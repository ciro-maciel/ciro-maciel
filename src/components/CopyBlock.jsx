import { Box, Button, CopyButton, Group, Text } from '@mantine/core'
import { IconCheck, IconCopy } from '@tabler/icons-react'
import { BORDER } from './PageBands'

/** A text to take away: what it is on the left, the button on the right, and the text below, whole. */
export function CopyBlock({ label, value, copyLabel = 'Copy', copiedLabel = 'Copied', maxHeight, children }) {
    return (
        <Box w="100%" bg="var(--mantine-color-body)" style={{ border: BORDER, minWidth: 0 }}>
            <Group justify="space-between" wrap="nowrap" px="md" py={6} style={{ borderBottom: BORDER }}>
                <Text fz={13} fw={800} c="gray.7">
                    {label}
                </Text>
                <CopyButton value={value}>
                    {({ copied, copy }) => (
                        <Button size="compact-sm" variant="subtle" color="gray.9" radius={0} fw={800} onClick={copy} leftSection={copied ? <IconCheck size={16} /> : <IconCopy size={16} />} aria-label={`${copied ? copiedLabel : copyLabel}: ${label}`}>
                            {copied ? copiedLabel : copyLabel}
                        </Button>
                    )}
                </CopyButton>
            </Group>
            <Box component="pre" tabIndex={0} m={0} p="md" fz={13} lh={1.7} c="gray.8" style={{ overflow: 'auto', maxHeight, fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', whiteSpace: maxHeight ? 'pre-wrap' : 'pre', overflowWrap: 'anywhere' }}>
                {children ?? value}
            </Box>
        </Box>
    )
}
