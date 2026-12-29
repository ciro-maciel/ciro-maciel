import { useEffect } from 'react'
import { Anchor, Box, Group, SimpleGrid, Stack, Table, Text } from '@mantine/core'
import { Link } from 'react-router-dom'
import { CTAButton } from '@ciromaciel/components-kit'
import { IconArrowRight } from '@tabler/icons-react'
import { Band, BandHead, BORDER, PageTitle } from '../components/PageBands'
import { CopyBlock } from '../components/CopyBlock'
import { useSeoMeta } from '../hooks/use-seo-meta'
import { DEVELOPERS as PAGE } from '../data/developers'

/** /developers (29/12/2026): the docs of the API and of the MCP servers. The words are in data/developers.js. */

const Code = ({ children }) => (
    <Text component="code" fz={13} fw={700} c="gray.9" ff="monospace" style={{ overflowWrap: 'anywhere' }}>
        {children}
    </Text>
)

function Rows({ children, minWidth = 560 }) {
    return (
        <Box w="100%" style={{ overflowX: 'auto', border: BORDER }}>
            <Table verticalSpacing="sm" horizontalSpacing="md" fz={14} miw={minWidth}>
                <Table.Tbody>{children}</Table.Tbody>
            </Table>
        </Box>
    )
}

export function Developers() {
    useSeoMeta({ title: PAGE.seo.title, description: PAGE.seo.description, url: PAGE.path })
    useEffect(() => {
        const previous = document.documentElement.lang
        document.documentElement.lang = 'en'
        return () => {
            document.documentElement.lang = previous
        }
    }, [])
    const { hero, quickstart, mcp, operations, authentication, reliability, errors, agents, closing } = PAGE
    return (
        <>
            <Band background="gray">
                <PageTitle {...hero}>
                    <Group gap="lg">
                        <CTAButton label={hero.cta.label} href={hero.cta.href} icon={<IconArrowRight size={18} />} />
                        <Anchor href={hero.contract.href} fz={15} fw={700} c="gray.9">
                            {hero.contract.label}
                        </Anchor>
                    </Group>
                </PageTitle>
            </Band>

            <Band id={quickstart.id} background="white">
                <Stack gap="xl">
                    <BandHead {...quickstart} />
                    <Stack gap="md">
                        {quickstart.samples.map(sample => (
                            <CopyBlock key={sample.label} label={sample.label} value={sample.code} />
                        ))}
                    </Stack>
                </Stack>
            </Band>

            <Band id={mcp.id} background="gray">
                <Stack gap="xl">
                    <BandHead {...mcp} />
                    <SimpleGrid cols={{ base: 1, md: 2 }} spacing="lg">
                        {mcp.servers.map(server => (
                            <Stack key={server.url} gap="sm" style={{ minWidth: 0 }}>
                                <Text component="h3" m={0} fz={18} fw={800} c="gray.9">
                                    {server.name}
                                </Text>
                                <Text fz={15} c="gray.6" lh={1.6} style={{ flex: 1 }}>
                                    {server.what}
                                </Text>
                                <CopyBlock label="Address" value={server.url} />
                            </Stack>
                        ))}
                    </SimpleGrid>
                    <CopyBlock label="Claude Code" value={mcp.command} />
                    <Text fz={15} c="gray.6" lh={1.6} maw={720}>
                        {mcp.note}
                    </Text>
                </Stack>
            </Band>

            <Band id={operations.id} background="white">
                <Stack gap="xl">
                    <BandHead {...operations} />
                    <Rows>
                        {operations.items.map(op => (
                            <Table.Tr key={op.id}>
                                <Table.Td w={64}>
                                    <Text fz={12} fw={800} c="gray.6">
                                        {op.method}
                                    </Text>
                                </Table.Td>
                                <Table.Td>
                                    <Code>{op.path}</Code>
                                </Table.Td>
                                <Table.Td c="gray.7">{op.summary}</Table.Td>
                            </Table.Tr>
                        ))}
                    </Rows>
                </Stack>
            </Band>

            <Band id={authentication.id} background="gray">
                <Stack gap="xl">
                    <BandHead {...authentication} />
                    <CopyBlock label="Get a key" value={authentication.code} />
                    <Rows minWidth={360}>
                        {authentication.scopes.map(([scope, what]) => (
                            <Table.Tr key={scope}>
                                <Table.Td>
                                    <Code>{scope}</Code>
                                </Table.Td>
                                <Table.Td c="gray.7">{what}</Table.Td>
                            </Table.Tr>
                        ))}
                    </Rows>
                    <Anchor href={authentication.link.href} fz={15} fw={700} c="gray.9">
                        {authentication.link.label}
                    </Anchor>
                </Stack>
            </Band>

            <Band id={reliability.id} background="white">
                <Stack gap={40}>
                    <BandHead {...reliability} />
                    <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing={32} verticalSpacing={32}>
                        {reliability.items.map(item => (
                            <Stack key={item.title} gap={6}>
                                <Text component="h3" m={0} fz={17} fw={800} c="gray.9">
                                    {item.title}
                                </Text>
                                <Text fz={15} c="gray.6" lh={1.6} style={{ overflowWrap: 'anywhere' }}>
                                    {item.text}
                                </Text>
                            </Stack>
                        ))}
                    </SimpleGrid>
                </Stack>
            </Band>

            <Band id={errors.id} background="gray">
                <Stack gap="xl">
                    <BandHead {...errors} />
                    <Rows>
                        {errors.items.map(item => (
                            <Table.Tr key={item.id} id={item.id} style={{ scrollMarginTop: 96 }}>
                                <Table.Td w={64}>
                                    <Text fz={13} fw={800} c="gray.6">
                                        {item.status}
                                    </Text>
                                </Table.Td>
                                <Table.Td>
                                    <Code>{item.id}</Code>
                                </Table.Td>
                                <Table.Td c="gray.7">{item.action}</Table.Td>
                            </Table.Tr>
                        ))}
                    </Rows>
                </Stack>
            </Band>

            <Band id={agents.id} background="white">
                <Stack gap="xl">
                    <BandHead {...agents} />
                    <Rows minWidth={360}>
                        {agents.links.map(link => (
                            <Table.Tr key={link.href}>
                                <Table.Td>
                                    <Anchor href={link.href} fw={700} fz={14} c="gray.9">
                                        {link.label}
                                    </Anchor>
                                </Table.Td>
                                <Table.Td c="gray.7">{link.what}</Table.Td>
                            </Table.Tr>
                        ))}
                    </Rows>
                </Stack>
            </Band>

            <Band background="gray">
                <Stack gap="lg" align="flex-start">
                    <BandHead eyebrow="Price" title={closing.title} text={closing.text} />
                    <Anchor component={Link} to={closing.link.href} fz={15} fw={700} c="gray.9">
                        {closing.link.label}
                    </Anchor>
                </Stack>
            </Band>
        </>
    )
}
