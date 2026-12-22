import { Box, Button, Container, Group, Stack, Text, Title } from '@mantine/core'
import { SECTION_BACKGROUNDS } from '@ciromaciel/components-kit'
import { IconExternalLink } from '@tabler/icons-react'
import { reviewUrl } from '../data/book-extras'

/**
 * The request for a review, at the end of a kit (22/12/2026): the reader who got
 * there has used the book, so it is the one place of the site that asks.
 *
 * Amazon's rule for authors: ask for an honest review, never for a good one, and
 * give nothing for it. The words ask what worked and what was missing.
 */
export function ReviewAsk({ book, background = 'white' }) {
    const href = reviewUrl(book)
    if (!href) return null
    return (
        <Box
            id="avaliar"
            bg={SECTION_BACKGROUNDS[background]}
            py={{ base: 72, md: 104 }}
        >
            <Container size="lg">
                <Group
                    justify="space-between"
                    align="flex-end"
                    gap={32}
                >
                    <Stack
                        gap="sm"
                        maw={640}
                    >
                        <Text
                            fz={13}
                            fw={800}
                            tt="uppercase"
                            c="gray.5"
                            lts="1.5px"
                        >
                            Se você leu o livro
                        </Text>
                        <Title
                            order={2}
                            fz={{ base: 26, md: 34 }}
                            style={{ textWrap: 'balance' }}
                        >
                            Conte na Amazon o que você fez com ele
                        </Title>
                        <Text
                            c="dimmed"
                            fz={17}
                            lh={1.6}
                        >
                            Uma ou duas frases bastam: a tarefa que ficou mais fácil, o que funcionou e o que faltou. É assim que a próxima pessoa do seu ofício descobre se o livro serve para ela, e ajuda a melhorar a próxima edição.
                        </Text>
                    </Stack>
                    <Button
                        w={{ base: '100%', xs: 'auto' }}
                        component="a"
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        size="lg"
                        radius={0}
                        color="gray.9"
                        variant="outline"
                        rightSection={<IconExternalLink size={18} />}
                    >
                        Escrever a avaliação
                    </Button>
                </Group>
            </Container>
        </Box>
    )
}
