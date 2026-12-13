import { Anchor, Box, Container, Grid, Group, SimpleGrid, Stack, Text, Title } from '@mantine/core'
import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { SECTION_BACKGROUNDS } from '@ciromaciel/components-kit'
import { IconArrowRight } from '@tabler/icons-react'
import { guidePath, guidesOfBook } from '../data/guides'
import { LINK_NAMES } from '../data/catalog'
import { useFormsEmbed } from './ContactForm'

const ORIGIN_PARAMS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'lk']

/**
 * The origin the guide's form will record: the one the visitor arrived with (a li- or par- link put it on
 * this page's address), carried forward; only without one, this page's own. Read after hydration, so the
 * server and the browser render the same link first.
 */
function useOrigin(fallback) {
    const { search } = useLocation()
    const [query, setQuery] = useState(fallback)
    useEffect(() => {
        const incoming = new URLSearchParams(search)
        const kept = new URLSearchParams()
        for (const name of ORIGIN_PARAMS) if (incoming.get(name)) kept.set(name, incoming.get(name))
        setQuery([...kept.keys()].length ? `?${kept}` : fallback)
    }, [search, fallback])
    return query
}

/**
 * The form reads the origin from the page address when it is sent (marketing/forms/embed, origin()). A
 * visitor who reached the kit with no utm_* or lk in the address would be recorded with no origin, so the
 * moment they start filling the form, this page's own origin is written into the address. Only then, so
 * the kit's address stays clean for everyone who only reads it, and never over an origin they came with.
 */
function keepOriginOnFocus(query) {
    if (typeof window === 'undefined') return
    const current = new URLSearchParams(window.location.search)
    if (ORIGIN_PARAMS.some(name => current.get(name))) return
    window.history.replaceState(window.history.state, '', `${window.location.pathname}${query}${window.location.hash}`)
}

/** The form of a guide, boxed, as on the guide's own page; sending it leads to that page with the download. */
function GuideForm({ guide, query }) {
    return (
        <Box
            id="receber"
            p={{ base: 'lg', sm: 'xl' }}
            bg="white"
            style={{ border: '1px solid var(--mantine-color-gray-3)' }}
            onFocusCapture={() => keepOriginOnFocus(query)}
        >
            <Stack gap="md">
                <Title
                    order={3}
                    fz={22}
                >
                    Receba o guia no seu e-mail
                </Title>
                <Text
                    c="gray.7"
                    lh={1.6}
                >
                    {`"${guide.title}", dez páginas em PDF. Chega em seguida, e você também pode baixar na próxima tela. Sem custo.`}
                </Text>
                <forms-embed form={guide.form} />
            </Stack>
        </Box>
    )
}

/**
 * The free guides of a book, as a band: on the kit (right under its hero, so whoever came from a search sees
 * it first) and on the book's page. Nothing when the book has no guide.
 *
 * `from` names the door in the address the form records (utm_content): from the kit it is
 * seo-kit-<book>, the measure the books' sales plan reads ("e-mails com origem seo-kit-…").
 *
 * By default it closes the hero (same gray, no top padding), so the band above and the white band below keep
 * alternating as the kit's sections do.
 */
export function GuideBand({ book, from = 'kit', background = SECTION_BACKGROUNDS.gray, isHeroEnd = true }) {
    const guides = guidesOfBook(book.slug)
    const content = from === 'kit' && LINK_NAMES[book.slug] ? `seo-kit-${LINK_NAMES[book.slug]}` : `livro-${LINK_NAMES[book.slug] ?? book.slug}`
    // Before the early return: the band of another book may have guides, and hooks keep their order.
    const query = useOrigin(`?utm_source=ciromaciel.click&utm_medium=${from}&utm_content=${content}`)
    // On the kit the first guide's form is right here (12/12/2026): whoever came from a search leaves the
    // e-mail without one more page. The book's page keeps only the links.
    const hasForm = from === 'kit' && guides.length > 0
    useFormsEmbed(hasForm)
    if (!guides.length) return null
    const cards = (
        <SimpleGrid
            cols={{ base: 1, sm: hasForm ? 1 : Math.min(guides.length, 3) }}
            spacing="lg"
        >
            {guides.map(guide => (
                <Anchor
                    key={guide.slug}
                    component={Link}
                    to={`${guidePath(guide)}${query}`}
                    underline="never"
                    c="inherit"
                >
                    <Box
                        p="lg"
                        h="100%"
                        bg="white"
                        style={{ border: '1px solid var(--mantine-color-gray-3)' }}
                    >
                        <Stack gap={8}>
                            <Text
                                fz={19}
                                fw={800}
                                c="gray.9"
                                lh={1.25}
                            >
                                {guide.title}
                            </Text>
                            <Text
                                fz={15}
                                c="gray.7"
                                lh={1.55}
                            >
                                {guide.promise}
                            </Text>
                            <Group gap={6}>
                                <Text
                                    component="span"
                                    c="gray.9"
                                    fw={700}
                                    fz={15}
                                >
                                    {hasForm ? 'Ver as dez páginas' : 'Receber as dez páginas por e-mail'}
                                </Text>
                                <IconArrowRight size={16} />
                            </Group>
                        </Stack>
                    </Box>
                </Anchor>
            ))}
        </SimpleGrid>
    )
    return (
        <Box
            component="section"
            aria-labelledby={`guides-${book.slug}`}
            bg={background}
            pt={isHeroEnd ? 0 : { base: 40, md: 56 }}
            pb={{ base: 40, md: 56 }}
        >
            <Container size="lg">
                <Stack gap="lg">
                    <Text
                        id={`guides-${book.slug}`}
                        component="h2"
                        m={0}
                        fz={13}
                        fw={800}
                        tt="uppercase"
                        lts="1.5px"
                        c="gray.6"
                    >
                        {guides.length > 1 ? 'Guias gratuitos do livro, em PDF' : 'Guia gratuito do livro, em PDF'}
                    </Text>
                    {hasForm ? (
                        <Grid
                            gutter={{ base: 'lg', md: 40 }}
                            align="flex-start"
                        >
                            <Grid.Col span={{ base: 12, md: 7 }}>{cards}</Grid.Col>
                            <Grid.Col span={{ base: 12, md: 5 }}>
                                <GuideForm
                                    guide={guides[0]}
                                    query={query}
                                />
                            </Grid.Col>
                        </Grid>
                    ) : (
                        cards
                    )}
                </Stack>
            </Container>
        </Box>
    )
}
