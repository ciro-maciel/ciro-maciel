/**
 * The tools this page offers to an agent in the browser (WebMCP, a W3C Community Group draft). Every page of the
 * site loads this file; a browser without `document.modelContext` stops at the first line and nothing runs.
 * The same work is available outside a browser: https://ciromaciel.click/developers
 */
;(() => {
    const modelContext = document.modelContext ?? navigator.modelContext
    if (!modelContext?.registerTool) return

    const API = 'https://api.ciromaciel.click'
    const answer = value => ({ content: [{ type: 'text', text: typeof value === 'string' ? value : JSON.stringify(value, null, 2) }] })

    async function read(url, options) {
        const response = await fetch(url, options)
        if (response.ok) return response
        const problem = await response.json().catch(() => ({}))
        throw new Error([problem.detail ?? `The server answered ${response.status}.`, problem.resolution].filter(Boolean).join(' '))
    }

    /** The path of a page of this site, or an error that says what was expected. */
    function pathOf(page) {
        const url = new URL(page || location.pathname, location.origin)
        if (url.origin !== location.origin) throw new Error('Only pages of this site can be read here. For another site, use convert_page_to_markdown.')
        return url.pathname.replace(/\/+$/, '')
    }

    const tools = [
        {
            name: 'search_site',
            description: 'Finds pages of this site by words: books, free kits, prompts, rules, tools and MCP connectors. Returns title, address and description, best first.',
            inputSchema: {
                type: 'object',
                properties: {
                    query: { type: 'string', minLength: 1, maxLength: 200, description: 'What to look for, in Portuguese when possible.' },
                    limit: { type: 'integer', minimum: 1, maximum: 20, description: 'How many results. The default is 8.' },
                },
                required: ['query'],
                additionalProperties: false,
            },
            annotations: { readOnlyHint: true },
            execute: async ({ query, limit = 8 }) => answer(await (await read(`${API}/v1/search?${new URLSearchParams({ q: query, limit })}`)).json()),
        },
        {
            name: 'read_page',
            description: 'Returns one page of this site in full, as Markdown. Without a path, it reads the page that is open.',
            inputSchema: {
                type: 'object',
                properties: { path: { type: 'string', maxLength: 500, description: 'Path of the page, such as /pricing. Leave out for the current page.' } },
                additionalProperties: false,
            },
            annotations: { readOnlyHint: true },
            execute: async ({ path } = {}) => answer(await (await read(`${pathOf(path)}/index.md`)).text()),
        },
        {
            name: 'list_books',
            description: 'Lists the books on using AI at work, in Portuguese, with who each is for, its price in BRL and where to buy it.',
            inputSchema: { type: 'object', properties: {}, additionalProperties: false },
            annotations: { readOnlyHint: true },
            execute: async () => answer(await (await read('/books.json')).json()),
        },
        {
            name: 'open_page',
            description: 'Opens a page of this site in this tab, so the person sees it. Use an address from search_site.',
            inputSchema: {
                type: 'object',
                properties: { path: { type: 'string', maxLength: 500, description: 'Path of the page to open, such as /tools.' } },
                required: ['path'],
                additionalProperties: false,
            },
            annotations: { readOnlyHint: false },
            execute: async ({ path }) => {
                const target = pathOf(path) || '/'
                // After the answer leaves: the page that would send it is about to close
                setTimeout(() => location.assign(target), 50)
                return answer(`Opening ${target}`)
            },
        },
        {
            name: 'generate_password',
            description: 'Generates a strong random password in this browser. It is not sent anywhere and not kept.',
            inputSchema: {
                type: 'object',
                properties: {
                    length: { type: 'integer', minimum: 8, maximum: 128, description: 'How many characters. The default is 20.' },
                    symbols: { type: 'boolean', description: 'Include symbols such as ! and #. The default is true.' },
                },
                additionalProperties: false,
            },
            annotations: { readOnlyHint: true },
            execute: async ({ length = 20, symbols = true } = {}) => {
                const alphabet = `ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789${symbols ? '!@#$%&*()-_=+[]{};:,.?' : ''}`
                // Values past the last whole multiple are dropped, so no character is likelier than another
                const ceiling = 256 - (256 % alphabet.length)
                let password = ''
                while (password.length < length) for (const byte of crypto.getRandomValues(new Uint8Array(length))) if (byte < ceiling && password.length < length) password += alphabet[byte % alphabet.length]
                return answer(password)
            },
        },
        {
            name: 'convert_page_to_markdown',
            description: 'Reads any public web page and returns its text as clean Markdown, without menus or ads.',
            inputSchema: {
                type: 'object',
                properties: { url: { type: 'string', format: 'uri', maxLength: 2000, description: 'Full address of the page, starting with https://.' } },
                required: ['url'],
                additionalProperties: false,
            },
            annotations: { readOnlyHint: true, untrustedContentHint: true },
            execute: async ({ url }) => answer(await (await read(`${API}/v1/markdown`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ url }) })).json()),
        },
    ]

    for (const tool of tools) {
        try {
            document.modelContext ? document.modelContext.registerTool(tool) : navigator.modelContext.registerTool(tool)
        } catch (error) {
            // One tool the browser refuses must not take the others with it
            console.warn(`[webmcp] ${tool.name}: ${error.message}`)
        }
    }
})()
