import { useEffect, useState } from 'react'
import { Anchor, Button, Group, SimpleGrid, Skeleton, Stack, Text } from '@mantine/core'
import { Link, useLocation } from 'react-router-dom'
import { Band, BandHead, PageTitle } from './PageBands'
import { CopyBlock } from './CopyBlock'
import { SITE } from '../data/site'

/**
 * A PAGE AS AN AGENT READS IT (29/12/2026), drawn by Template in place of the page when the address has
 * `?mode=agent`. The text is the page's own Markdown, the file the server gives to agents: what the person sees
 * here is what their agent gets.
 *
 * Who arrives: someone who wants their AI to use this page. They leave with one request to paste, or with the
 * servers connected.
 */
const TOOLS_MCP = 'https://mcp.tools.ciromaciel.click/mcp'
const DOCS_MCP = 'https://api.ciromaciel.click/docs/mcp'

export const twinPath = pathname => `${pathname.replace(/\/+$/, '')}/index.md`

/** The Markdown with its links working, and the ones of this site staying in the agent's mode. */
function Linked({ text }) {
    const parts = text.split(/(https?:\/\/[^\s)\]"'`|>]+)/g)
    return parts.map((part, index) => {
        if (index % 2 === 0) return part
        const isHere = part.startsWith(`${SITE.url}/`) && !/\.\w+$/.test(part) && !part.startsWith(`${SITE.url}/tools/`)
        return isHere ? (
            <Anchor key={index} component={Link} to={`${part.slice(SITE.url.length)}?mode=agent`} c="gray.9" fz="inherit" underline="always">
                {part}
            </Anchor>
        ) : (
            <Anchor key={index} href={part} c="gray.9" fz="inherit" underline="always">
                {part}
            </Anchor>
        )
    })
}

export function AgentView({ onLeave }) {
    const { pathname } = useLocation()
    const [page, setPage] = useState({ status: 'loading' })
    const [attempt, setAttempt] = useState(0)
    const address = `${SITE.url}${pathname.replace(/\/+$/, '') || '/'}`

    useEffect(() => {
        const controller = new AbortController()
        setPage({ status: 'loading' })
        fetch(twinPath(pathname), { signal: controller.signal })
            .then(async response => {
                if (!response.ok || !response.headers.get('content-type')?.includes('markdown')) return setPage({ status: response.status === 404 ? 'missing' : 'failed' })
                setPage({ status: 'ready', text: await response.text() })
            })
            .catch(error => error.name !== 'AbortError' && setPage({ status: 'failed' }))
        return () => controller.abort()
    }, [pathname, attempt])

    return (
        <>
            <Band background="gray">
                <PageTitle eyebrow="Modo agente" title="Entregue esta página ao seu assistente de IA." description="Cole o pedido abaixo no Claude, no ChatGPT ou no assistente que você usa. Ele lê o mesmo conteúdo em texto limpo e responde em cima dele.">
                    <CopyBlock label="Pedido para colar" copyLabel="Copiar" copiedLabel="Copiado" maxHeight={220} value={`Leia ${address === `${SITE.url}/` ? SITE.url : address}/index.md e me diga, em poucas linhas, o que tem aqui para mim. Depois me pergunte o que eu quero fazer e use as ferramentas da página, se ajudar.`} />
                    <Button variant="default" radius={0} fw={800} onClick={onLeave}>
                        Voltar para a página
                    </Button>
                </PageTitle>
            </Band>

            <Band background="white">
                <Stack gap="xl">
                    <BandHead eyebrow="Conectar" title="Ou ligue as ferramentas de uma vez." text="Adicione um destes endereços como conector no seu assistente. Sem cadastro e sem chave." />
                    <SimpleGrid cols={{ base: 1, md: 2 }} spacing="lg">
                        <CopyBlock label="Ferramentas: gráfico, voz, favicon e mais" copyLabel="Copiar" copiedLabel="Copiado" value={TOOLS_MCP} />
                        <CopyBlock label="Este site: buscar e ler" copyLabel="Copiar" copiedLabel="Copiado" value={DOCS_MCP} />
                    </SimpleGrid>
                    <Group gap="lg">
                        <Anchor component={Link} to="/developers" fz={15} fw={700} c="gray.9">
                            API e documentação
                        </Anchor>
                        <Anchor href="/llms.txt" fz={15} fw={700} c="gray.9">
                            llms.txt
                        </Anchor>
                        <Anchor href="/openapi.json" fz={15} fw={700} c="gray.9">
                            OpenAPI
                        </Anchor>
                    </Group>
                </Stack>
            </Band>

            <Band background="gray">
                <Stack gap="xl">
                    <BandHead eyebrow="O que ele lê" title="O texto desta página, em Markdown." />
                    {page.status === 'loading' && <Skeleton h={320} radius={0} aria-label="Carregando o texto da página" />}
                    {page.status === 'ready' && (
                        <CopyBlock label={twinPath(pathname)} copyLabel="Copiar tudo" copiedLabel="Copiado" value={page.text} maxHeight="70vh">
                            <Linked text={page.text} />
                        </CopyBlock>
                    )}
                    {page.status === 'missing' && <Text c="gray.7">Esta página não tem versão em texto.</Text>}
                    {page.status === 'failed' && (
                        <Group gap="md">
                            <Text c="gray.7">O texto não carregou.</Text>
                            <Button variant="default" radius={0} fw={800} onClick={() => setAttempt(count => count + 1)}>
                                Tentar de novo
                            </Button>
                        </Group>
                    )}
                </Stack>
            </Band>
        </>
    )
}
