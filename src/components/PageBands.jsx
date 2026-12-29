import { Box, Container, Stack, Text } from '@mantine/core'
import { SECTION_BACKGROUNDS } from '@ciromaciel/components-kit'

/**
 * The pieces of a plain page of the site: the band that alternates white and gray, the small label, the heading
 * and the opening. /developers, /pricing and the agent view are made of them.
 */
export const BORDER = '1px solid var(--mantine-color-gray-2)'

export function Band({ id, background, children }) {
    return (
        <Box id={id} component="section" bg={SECTION_BACKGROUNDS[background]} py={{ base: 64, md: 96 }} style={{ scrollMarginTop: 80 }}>
            <Container size="lg">{children}</Container>
        </Box>
    )
}

export function Label({ children }) {
    return (
        <Text fz={13} fw={800} tt="uppercase" lts="1.5px" c="gray.6">
            {children}
        </Text>
    )
}

export function Heading({ children }) {
    return (
        <Text component="h2" m={0} c="gray.9" fz={{ base: 26, md: 34 }} fw={900} lh={1.2} style={{ letterSpacing: '-0.02em', textWrap: 'balance' }}>
            {children}
        </Text>
    )
}

/** The label, the heading and the sentence that open a band. */
export function BandHead({ eyebrow, title, text }) {
    return (
        <Stack gap="sm" maw={720}>
            <Label>{eyebrow}</Label>
            <Heading>{title}</Heading>
            {text && (
                <Text fz={{ base: 16, md: 17 }} c="gray.6" lh={1.65}>
                    {text}
                </Text>
            )}
        </Stack>
    )
}

export function PageTitle({ eyebrow, title, description, children }) {
    return (
        <Stack gap="lg" align="flex-start" maw={820}>
            <Label>{eyebrow}</Label>
            <Text component="h1" m={0} c="gray.9" fz={{ base: 32, sm: 44, md: 52 }} lh={1.1} fw={900} style={{ letterSpacing: '-0.03em', textWrap: 'balance' }}>
                {title}
            </Text>
            <Text fz={{ base: 16, md: 18 }} c="gray.6" lh={1.6} maw={700}>
                {description}
            </Text>
            {children}
        </Stack>
    )
}
