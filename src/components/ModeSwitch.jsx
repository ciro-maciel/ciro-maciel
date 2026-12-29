import { Group, Text } from '@mantine/core'
import { useAgentMode } from '../hooks/use-agent-mode'
import './mode-switch.css'

/** Who is reading: a person or an agent. Two buttons side by side, the current one filled. */
export function ModeSwitch({ onChange, ...rest }) {
    const { isAgent, setMode } = useAgentMode()
    const pick = wantsAgent => {
        setMode(wantsAgent)
        onChange?.()
    }
    return (
        <Group gap={0} wrap="nowrap" role="group" aria-label="Quem está lendo" className="mode-switch" {...rest}>
            {[
                [false, 'Pessoa'],
                [true, 'Agente'],
            ].map(([wantsAgent, label]) => (
                <button key={label} type="button" className="mode-switch-option" aria-pressed={isAgent === wantsAgent} onClick={() => pick(wantsAgent)}>
                    <Text component="span" fz={13} fw={800} inherit={false}>
                        {label}
                    </Text>
                </button>
            ))}
        </Group>
    )
}
