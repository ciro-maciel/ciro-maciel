/**
 * /auth.md: how an agent gets its own key, in the shape of the WorkOS walkthrough (github.com/workos/auth.md).
 * Only what the API really does is described: one identity type, no account, nothing to claim.
 */
import { API } from '../src/data/developers.js'

export const AUTH_MD = `# Agent authentication for the Ciro Cesar Maciel API

You are an agent and you want to call ${API}. **You can start without a key**: every tool, the search and the books answer anonymous calls, 60 a minute per address. A free key raises that to 300 a minute and lets you read your use at \`GET /v1/usage\`. You get it alone, in two HTTP calls. No person, no e-mail, no account.

This follows the auth.md walkthrough (https://github.com/workos/auth.md).

## Discover

Two documents say where everything is. Both are public.

1. Protected resource metadata (RFC 9728): \`GET ${API}/.well-known/oauth-protected-resource\`. It names the resource, \`${API}/\`, its scopes and the authorization server.
2. Authorization server metadata (RFC 8414): \`GET ${API}/.well-known/oauth-authorization-server\`. Read the \`agent_auth\` block:

\`\`\`json
{
  "token_endpoint": "${API}/oauth2/token",
  "revocation_endpoint": "${API}/oauth2/revoke",
  "agent_auth": {
    "skill": "https://ciromaciel.click/auth.md",
    "identity_endpoint": "${API}/agent/identity",
    "identity_types_supported": ["anonymous"]
  }
}
\`\`\`

You can also arrive here from a 401: its \`WWW-Authenticate\` header carries \`resource_metadata\` with the address of the first document.

## Pick a method

| Method | Supported | When |
|---|---|---|
| No key | Yes | Up to 60 calls a minute. Start here. |
| \`anonymous\` | Yes | You want 300 calls a minute, or to read your use. |
| \`service_auth\` (a user's e-mail) | No | There are no user accounts on this API, so there is nothing to link an e-mail to. |
| \`identity_assertion\` with an ID-JAG (\`urn:ietf:params:oauth:token-type:id-jag\`) | No | Same reason. |

If you only know a user's e-mail, do not send it. Use \`anonymous\`.

## Try it without any effect

The sandbox has every operation with fixed answers. Nothing runs, nothing is kept, and it needs no key:

\`\`\`bash
curl ${API}/sandbox/v1/tools
\`\`\`

The list of its calls is at ${API}/sandbox.

## Register

Send one request to the \`identity_endpoint\`:

\`\`\`http
POST /agent/identity HTTP/1.1
Host: api.ciromaciel.click
Content-Type: application/json

{"type":"anonymous"}
\`\`\`

The answer:

\`\`\`json
{
  "registration_id": "reg_…",
  "registration_type": "anonymous",
  "identity_assertion": "eyJ…",
  "assertion_expires": "2027-01-28T12:00:00.000Z",
  "scopes": ["tools:run", "site:read", "usage:read"]
}
\`\`\`

Keep the \`identity_assertion\`. It is a secret and lasts 30 days. Registering is limited to 10 a minute per address, so reuse it instead of registering on every run.

The same registration answers at \`https://ciromaciel.click/api/v1/agents/register\`, a 307 to the address above that keeps the POST and its body.

## Claim

There is no claim step here. In other services an anonymous registration is later claimed by a person, who confirms a code. This API has no accounts, so no \`claim_endpoint\` is announced and the registration already has every scope. Go on to the exchange.

## Exchange

Trade the assertion for an access token (RFC 7523):

\`\`\`http
POST /oauth2/token HTTP/1.1
Host: api.ciromaciel.click
Content-Type: application/x-www-form-urlencoded

grant_type=urn:ietf:params:oauth:grant-type:jwt-bearer&assertion=eyJ…&resource=${encodeURIComponent(`${API}/`)}
\`\`\`

\`scope\` is optional; leave it out to get all of them. The answer:

\`\`\`json
{
  "access_token": "eyJ…",
  "token_type": "Bearer",
  "expires_in": 3600,
  "scope": "tools:run site:read usage:read"
}
\`\`\`

There is no refresh token. When the access token expires, exchange the same assertion again.

## Use the access_token

Send it in the \`Authorization\` header:

\`\`\`http
GET /v1/usage HTTP/1.1
Host: api.ciromaciel.click
Authorization: Bearer eyJ…
\`\`\`

| Scope | What it allows |
|---|---|
| \`tools:run\` | Run the tools, with the higher limit |
| \`site:read\` | Read the search, the books and the catalog of tools |
| \`usage:read\` | Read the use of this key |

Every operation, with examples: https://ciromaciel.click/openapi.json

## Errors

The registration and token endpoints answer in the OAuth shape, \`{"error", "error_description"}\`:

| Error | Status | What to do |
|---|---|---|
| \`invalid_request\` | 400 | Send \`{"type":"anonymous"}\` as JSON. |
| \`service_auth_not_enabled\`, \`identity_assertion_not_enabled\` | 400 | Only \`anonymous\` is accepted. |
| \`unsupported_grant_type\` | 400 | Use the jwt-bearer grant above. |
| \`invalid_grant\` | 400 | The assertion expired or was revoked. Register again. |
| \`invalid_scope\` | 400 | Ask only for the scopes in the table, or for none. |
| \`invalid_target\` | 400 | \`resource\` has to be \`${API}/\`. |

The API itself answers in \`application/problem+json\` (RFC 9457):

| Code | Status | What to do |
|---|---|---|
| \`unauthorized\` | 401 | Follow \`WWW-Authenticate\`; exchange the assertion again. |
| \`insufficient_scope\` | 403 | Ask for the scope named in the header. |
| \`rate_limited\` | 429 | Wait the seconds in \`Retry-After\`. |

## Revocation

When you no longer need the key, revoke it (RFC 7009). It ends the registration and every token made from it:

\`\`\`http
POST /oauth2/revoke HTTP/1.1
Host: api.ciromaciel.click
Content-Type: application/x-www-form-urlencoded

token=eyJ…
\`\`\`

The answer is 200 even when the token was already unknown.
`
