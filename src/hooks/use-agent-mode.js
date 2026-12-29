import { useCallback, useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

/**
 * The site has two readers. `?mode=agent` shows a page as an agent gets it: a fetch with it receives the Markdown
 * from the server (the Hoster), and a person who opens it in the browser sees the same text on the screen.
 *
 * The mode is read after the first render on purpose: the HTML of the build is always the person's page, and
 * React has to hydrate the same tree.
 */
export function useAgentMode() {
    const { pathname, search } = useLocation()
    const navigate = useNavigate()
    const [isAgent, setIsAgent] = useState(false)

    useEffect(() => setIsAgent(new URLSearchParams(search).get('mode') === 'agent'), [search])

    const setMode = useCallback(
        wantsAgent => {
            const params = new URLSearchParams(search)
            if (wantsAgent) params.set('mode', 'agent')
            else params.delete('mode')
            const query = params.toString()
            navigate({ pathname, search: query ? `?${query}` : '' }, { preventScrollReset: true })
        },
        [navigate, pathname, search]
    )
    return { isAgent, setMode }
}
