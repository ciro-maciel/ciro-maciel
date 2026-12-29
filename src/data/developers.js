/**
 * /developers (29/12/2026): the documentation of the API and of the two MCP servers, in English like the API.
 *
 * Who arrives: a developer, or the agent of one, that wants a chart, an MP3 or the text of a page from code and
 * does not want an account first. What blocks them: a sign-up, a key in an e-mail, a contract to guess. What
 * they leave with: a call that already worked, and the address of the contract.
 *
 * Plain data, no React: pages/Developers.jsx draws it, scripts/prerender.js writes it for crawlers and, from
 * that, the Markdown. The operations come from the contract itself (scripts/sync-api.js). The `id` of each
 * error is the anchor every error answer of the API points to: do not rename them.
 */
import OPERATIONS from './api-operations.json'

export const API = 'https://api.ciromaciel.click'
export const TOOLS_MCP = 'https://mcp.tools.ciromaciel.click/mcp'
export const DOCS_MCP = `${API}/docs/mcp`
export const REPO = 'https://github.com/ciro-maciel/agent-kit'

export const DEVELOPERS = {
    path: '/developers',
    seo: {
        title: 'Ciro Cesar Maciel API: developer docs, MCP and quickstart',
        description: 'REST API and MCP servers with no sign-up: draw charts, read pages as Markdown, make MP3s and search the books. OpenAPI 3.1, sandbox and free keys.',
    },
    hero: {
        eyebrow: 'For developers and their agents',
        title: 'Ciro Cesar Maciel API: your first call works before you sign up.',
        description: 'The tools of this site, and everything written on it, from your code or from your agent. No account, no card, no key to start. Every operation is in one OpenAPI 3.1 document, and every error says what to do next.',
        cta: { label: 'Make the first call', href: '#quickstart' },
        contract: { label: 'Open the OpenAPI document', href: '/openapi.json' },
    },
    quickstart: {
        id: 'quickstart',
        eyebrow: 'Quickstart',
        title: 'Copy, paste, done.',
        text: 'This reads a web page and gives back clean Markdown. It runs as it is.',
        samples: [
            { label: 'curl', code: `curl ${API}/v1/markdown \\\n  -H 'Content-Type: application/json' \\\n  -d '{"url":"https://example.com"}'` },
            { label: 'JavaScript', code: `const response = await fetch('${API}/v1/markdown', {\n    method: 'POST',\n    headers: { 'Content-Type': 'application/json' },\n    body: JSON.stringify({ url: 'https://example.com' }),\n})\nconst page = await response.json()` },
            { label: 'Python', code: `import json, urllib.request\n\nrequest = urllib.request.Request(\n    "${API}/v1/markdown",\n    data=json.dumps({"url": "https://example.com"}).encode(),\n    headers={"Content-Type": "application/json"},\n)\npage = json.load(urllib.request.urlopen(request))` },
        ],
    },
    mcp: {
        id: 'mcp',
        eyebrow: 'MCP servers',
        title: 'Give the tools to your assistant.',
        text: 'Two servers, both over Streamable HTTP, both with no sign-in. Paste the address in Claude, ChatGPT, Cursor or any MCP client.',
        servers: [
            { name: 'Tools', what: 'Does the work: charts, favicons, speech, page to Markdown, time zones, passwords, backgrounds and mind maps.', url: TOOLS_MCP },
            { name: 'Docs', what: 'Finds and reads this site: the books, the kits, the prompts and this guide.', url: DOCS_MCP },
        ],
        command: `claude mcp add --transport http ciromaciel-tools ${TOOLS_MCP}\nclaude mcp add --transport http ciromaciel-docs ${DOCS_MCP}`,
        note: 'In a browser that supports WebMCP, every page of this site also registers its own tools: search, get a page, list the books, draw a chart, turn any page into Markdown and switch between the view for people and the view for agents.',
    },
    operations: {
        id: 'operations',
        eyebrow: 'API reference',
        title: 'Every operation, on one screen.',
        text: 'The parameters, the examples and the shape of each answer are in the OpenAPI document. The base address is https://api.ciromaciel.click and the version is in the path.',
        items: OPERATIONS,
    },
    authentication: {
        id: 'authentication',
        eyebrow: 'API keys',
        title: 'A key is optional, free, and your agent gets it alone.',
        text: 'Without a key you have 60 requests a minute per address. With one, 300, and you can read your use. It takes two calls and no person.',
        code: `# 1. Register. You get an identity_assertion, valid for 30 days\ncurl ${API}/agent/identity \\\n  -H 'Content-Type: application/json' -d '{"type":"anonymous"}'\n\n# 2. Exchange it for an access token, valid for 1 hour\ncurl ${API}/oauth2/token \\\n  -d grant_type=urn:ietf:params:oauth:grant-type:jwt-bearer \\\n  -d assertion=YOUR_IDENTITY_ASSERTION\n\n# 3. Use it\ncurl ${API}/v1/usage -H 'Authorization: Bearer YOUR_ACCESS_TOKEN'`,
        scopes: [
            ['tools:run', 'Run the tools, with the higher limit'],
            ['site:read', 'Read the search, the books and the catalog of tools'],
            ['usage:read', 'Read the use of this key'],
        ],
        link: { label: 'The whole walkthrough, written for agents', href: '/auth.md' },
    },
    reliability: {
        id: 'reliability',
        eyebrow: 'What to count on',
        title: 'Built for a program that retries.',
        items: [
            { title: 'Sandbox', text: `Put /sandbox before the path, as in ${API}/sandbox/v1/charts, and you get a fixed example of the answer. Nothing runs, so it is safe for tests. The whole list is at ${API}/sandbox.` },
            { title: 'Safe retries', text: 'Send an Idempotency-Key in any POST under /v1. The same key with the same body gives back the first answer for 24 hours, with the header Idempotency-Replayed.' },
            { title: 'Limits you can see', text: 'Every answer carries RateLimit and RateLimit-Policy. Over the limit, the answer is 429 with Retry-After in seconds.' },
            { title: 'Long jobs', text: 'A speech answers 202 with an address in Location. Read it until status is succeeded or failed.' },
            { title: 'Batch', text: 'POST /v1/batch runs several operations in one call. Each one brings its own status, so one failure does not lose the others.' },
            { title: 'Pages', text: 'Lists take limit and cursor. Use next_cursor exactly as it came; when it is null, the list is over.' },
            { title: 'Versions', text: 'The version is in the path, /v1. A change that breaks a client gets a new version, and the old one announces its end with the headers Deprecation and Sunset.' },
        ],
    },
    errors: {
        id: 'errors',
        eyebrow: 'Errors',
        title: 'Every error says what to do next.',
        text: 'Errors are application/problem+json (RFC 9457), with a stable code to branch on, a detail and a resolution.',
        items: [
            { id: 'invalid_input', status: 400, action: 'Change the input as detail says. The same call fails the same way.' },
            { id: 'invalid_json', status: 400, action: 'Send a JSON object with Content-Type: application/json.' },
            { id: 'invalid_cursor', status: 400, action: 'Use next_cursor as it came, or start again without cursor.' },
            { id: 'unauthorized', status: 401, action: 'Get a key in two calls, or exchange the assertion again: the access token lasts one hour.' },
            { id: 'insufficient_scope', status: 403, action: 'Ask for the scope at /oauth2/token, or leave scope out to get all of them.' },
            { id: 'not_found', status: 404, action: 'Check the path against the OpenAPI document.' },
            { id: 'method_not_allowed', status: 405, action: 'Use one of the methods in the Allow header.' },
            { id: 'idempotency_conflict', status: 409, action: 'This key already answered another body. Use a new one.' },
            { id: 'rate_limited', status: 429, action: 'Wait the seconds in Retry-After. A free key raises the limit.' },
            { id: 'internal_error', status: 500, action: 'Try once more in a few seconds. If it fails again, tell Ciro through the contact page.' },
            { id: 'upstream_failed', status: 502, action: 'Nothing was produced. Wait a few seconds and try once more.' },
        ],
    },
    agents: {
        id: 'agents',
        eyebrow: 'For agents',
        title: 'Every page of this site has a version for you.',
        text: 'Add ?mode=agent to any address, or ask for it with Accept: text/markdown, and the page comes as clean Markdown.',
        links: [
            { label: 'llms.txt', href: '/llms.txt', what: 'the index of the site' },
            { label: 'auth.md', href: '/auth.md', what: 'how to get a key, step by step' },
            { label: 'pricing.md', href: '/pricing.md', what: 'what is free and what has a price' },
            { label: 'ard.json', href: '/.well-known/ard.json', what: 'the catalog of servers, API, agent and skills' },
            { label: 'Ask the site', href: '/ask?query=chart', what: 'NLWeb: a question in, the pages that answer it out' },
            { label: 'A2A agent card', href: '/.well-known/agent-card.json', what: 'the site as an agent other agents can message' },
            { label: 'Skills and plugin', href: REPO, what: 'the public repository with the skills, the plugin and AGENTS.md' },
        ],
    },
    closing: {
        title: 'Free, and why.',
        text: 'These tools exist because Ciro uses them in his own work. There is no paid plan of the API. If a limit gets in your way, say what you are building.',
        link: { label: 'Talk to Ciro', href: '/contact' },
    },
}

/**
 * What the agent's view of the home adds to the page's own text (scripts/agent-pages.js): the way in, in the
 * order an agent needs it. The home sells to a person; this says what can be called and how.
 */
export const HOME_FOR_AGENTS = `## For agents

You are reading the agent view of ciromaciel.click. Any page has one: add \`?mode=agent\`, or send \`Accept: text/markdown\`.

### Key capabilities

- Run free tools: draw a chart from CSV, read a web page as Markdown, turn text into an MP3, compare time zones, generate passwords, favicons, backgrounds and mind maps.
- Recommend a book on using AI at work, in Portuguese, with its price and where to buy it.
- Find a ready prompt, a rule for CLAUDE.md, an agent with a job or an MCP connector.

### API endpoints

Base address: ${API} · Contract: https://ciromaciel.click/openapi.json (OpenAPI 3.1) · Guide: https://ciromaciel.click/developers

| Method | Path | What it does |
|---|---|---|
${OPERATIONS.map(op => `| ${op.method} | ${op.path} | ${op.summary} |`).join('\n')}

### MCP servers

- Tools, to act: ${TOOLS_MCP} (Streamable HTTP, no sign-in)
- Docs, to search and read this site: ${DOCS_MCP} (Streamable HTTP, no sign-in)

### Authentication

None is needed: 60 requests a minute per address. A free key raises that to 300 and takes two calls, with no person: https://ciromaciel.click/auth.md

### Prices

The tools, the API and the kits are free. The books, sold on Amazon, and the two paid plans are at https://ciromaciel.click/pricing.md

### More

- Index of the site: https://ciromaciel.click/llms.txt
- Catalog of everything offered to agents: https://ciromaciel.click/.well-known/ard.json
- Ask in plain words (NLWeb): ${API}/ask?query=grafico
- Skills to install: ${REPO}
- Every address: https://ciromaciel.click/sitemap.xml`
