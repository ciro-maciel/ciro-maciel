import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Layout, scrollBehavior } from '@ciromaciel/components-kit'
import { SiteHeader } from './SiteHeader'
import { SiteFooter } from './SiteFooter'
import { FOOTER } from '../data/catalog'
import { AgentView } from './AgentView'
import { useAgentMode } from '../hooks/use-agent-mode'
import { IconMailOpened } from '@tabler/icons-react'

/**
 * Casca do site: o SiteHeader, com os menus, e o rodapé (SiteFooter) em volta da
 * rota atual. Os menus e o que eles listam estão em `data/catalog.js`.
 */
export function Template() {
    const location = useLocation()
    const { isAgent, setMode } = useAgentMode()

    useEffect(() => {
        // An address with an anchor opens on it: every error of the API links to its line of /developers
        const target = location.hash && document.getElementById(location.hash.slice(1))
        if (target) target.scrollIntoView()
        else window.scrollTo({ top: 0, behavior: scrollBehavior() })
    }, [location.pathname, isAgent])

    return (
        <Layout>
            {/* THE BAR WITH THE MENUS, since 01/10/2026: `SiteHeader`, not the
                kit's `Header`, which only takes anchors. The logotype, its
                208 px and the two calls to action are the same as before; the
                long history of the logotype's size is in SiteHeader. */}
            <SiteHeader
                ctas={[
                    // 29/12/2026: GitHub left the bar (it is in the footer) and the switch between the two
                    // readers, person and agent, took its place (ModeSwitch.jsx).
                    // 31/10/2026: the filled button captures the contact (the letters) instead of
                    // sending people to LinkedIn; LinkedIn stays in the footer.
                    { label: 'Receber as cartas', scrollTo: 'cartas', icon: IconMailOpened },
                ]}
            />

            <main style={{ flex: 1 }}>
                {isAgent ? <AgentView onLeave={() => setMode(false)} /> : <Outlet />}
            </main>

            {/* THE FOOTER (SiteFooter.jsx): the same one on every tool page
                at /tools/<id>, synced into `tools` by
                scripts/sync-footer.js. The data is FOOTER in data/catalog.js. */}
            <SiteFooter footer={FOOTER} />
        </Layout>
    )
}
