import { Anchor, Group, SimpleGrid, Stack, Text } from '@mantine/core'
import { Link } from 'react-router-dom'
import { CTAButton } from '@ciromaciel/components-kit'
import { IconArrowRight } from '@tabler/icons-react'
import { Band, BandHead, BORDER, PageTitle } from '../components/PageBands'
import { useSeoMeta } from '../hooks/use-seo-meta'
import { shortLink } from '../data/catalog'
import { PRICING as PAGE } from '../data/pricing'

/** /pricing (29/12/2026): what is free and what has a price. The words are in data/pricing.js. */

const NextStep = ({ to, children }) => (
    <Anchor component={Link} to={to} fz={15} fw={700} c="gray.9">
        {children}
    </Anchor>
)

// The Amazon link that counts the click (data/catalog.js), or the store's own address
const storeOf = book => shortLink('amz-livro', book.slug) ?? book.store

export function Pricing() {
    useSeoMeta({ title: PAGE.seo.title, description: PAGE.seo.description, url: PAGE.path })
    const { hero, free, books, plans, lines, faq, closing } = PAGE
    return (
        <>
            <Band background="gray">
                <PageTitle {...hero}>
                    <CTAButton label="Ver os livros e os preços" href={`#${books.id}`} icon={<IconArrowRight size={18} />} />
                </PageTitle>
            </Band>

            <Band id={free.id} background="white">
                <Stack gap={40}>
                    <BandHead {...free} />
                    <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing={32} verticalSpacing={32}>
                        {free.items.map(item => (
                            <Stack key={item.name} gap={6} align="flex-start">
                                <Text component="h3" m={0} fz={18} fw={800} c="gray.9">
                                    {item.name}
                                </Text>
                                <Text fz={15} c="gray.6" lh={1.6}>
                                    {item.text}
                                </Text>
                                <NextStep to={item.href}>{item.label}</NextStep>
                            </Stack>
                        ))}
                    </SimpleGrid>
                </Stack>
            </Band>

            <Band id={books.id} background="gray">
                <Stack gap={40}>
                    <BandHead {...books} />
                    {books.groups.map(group => (
                        <Stack key={group.title} gap={0}>
                            <Text component="h3" m={0} pb="sm" fz={18} fw={800} c="gray.9">
                                {group.title}
                            </Text>
                            {group.items.map(book => (
                                <Group key={book.slug} justify="space-between" align="center" gap="md" py="md" style={{ borderTop: BORDER }}>
                                    <Stack gap={2} style={{ flex: '1 1 260px', minWidth: 0 }}>
                                        <NextStep to={book.page}>{book.name}</NextStep>
                                        <Text fz={14} c="gray.6" lh={1.5}>
                                            {book.subtitle}
                                        </Text>
                                    </Stack>
                                    <Group gap="lg" wrap="nowrap">
                                        <Text fz={18} fw={900} c="gray.9" style={{ whiteSpace: 'nowrap' }}>
                                            {book.priceText}
                                        </Text>
                                        <Anchor href={storeOf(book)} target="_blank" rel="noopener noreferrer" fz={14} fw={700} c="gray.9" aria-label={`Comprar ${book.name} na Amazon`}>
                                            Comprar na Amazon
                                        </Anchor>
                                    </Group>
                                </Group>
                            ))}
                        </Stack>
                    ))}
                </Stack>
            </Band>

            <Band id={plans.id} background="white">
                <Stack gap={40}>
                    <BandHead {...plans} />
                    <SimpleGrid cols={{ base: 1, md: 2 }} spacing="lg">
                        {plans.items.map(plan => (
                            <Stack key={plan.name} gap="sm" p="xl" align="flex-start" style={{ border: BORDER }}>
                                <Text component="h3" m={0} fz={18} fw={800} c="gray.9">
                                    {plan.name}
                                </Text>
                                <Text fz={24} fw={900} c="gray.9" lh={1.2}>
                                    {plan.priceText}
                                </Text>
                                <Text fz={15} c="gray.6" lh={1.6} style={{ flex: 1 }}>
                                    {plan.text}
                                </Text>
                                <NextStep to={plan.href}>{plan.label}</NextStep>
                            </Stack>
                        ))}
                    </SimpleGrid>
                </Stack>
            </Band>

            <Band id={lines.id} background="gray">
                <Stack gap="xl">
                    <BandHead {...lines} />
                    <Group gap="lg">
                        {lines.items.map(line => (
                            <Anchor key={line.name} href={line.href} target="_blank" rel="noopener noreferrer" fz={15} fw={700} c="gray.9">
                                {line.name}
                            </Anchor>
                        ))}
                    </Group>
                </Stack>
            </Band>

            <Band id={faq.id} background="white">
                <Stack gap={40}>
                    <BandHead eyebrow={faq.eyebrow} title={faq.title} />
                    <SimpleGrid cols={{ base: 1, md: 2 }} spacing={32} verticalSpacing={32}>
                        {faq.questions.map(item => (
                            <Stack key={item.question} gap={6}>
                                <Text component="h3" m={0} fz={17} fw={800} c="gray.9">
                                    {item.question}
                                </Text>
                                <Text fz={15} c="gray.6" lh={1.6}>
                                    {item.answer}
                                </Text>
                            </Stack>
                        ))}
                    </SimpleGrid>
                    <Group gap="sm">
                        <Text fz={16} fw={800} c="gray.9">
                            {closing.title}
                        </Text>
                        <Text fz={16} c="gray.6">
                            {closing.text}
                        </Text>
                        <Anchor href={closing.link.href} target="_blank" rel="noopener noreferrer" fz={16} fw={700} c="gray.9">
                            {closing.link.label}
                        </Anchor>
                    </Group>
                </Stack>
            </Band>
        </>
    )
}
