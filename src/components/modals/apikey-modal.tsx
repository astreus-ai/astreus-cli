import React from 'react';
import { Box, Text } from 'ink';
import TextInput from 'ink-text-input';
import type { ProviderType } from '../../types';
import { getEnvKeyName } from '../../utils/env';

interface ApiKeyModalProps {
  provider: ProviderType;
  value: string;
  onChange: (value: string) => void;
  onSubmit: (value: string) => void;
}

export function ApiKeyModal({ provider, value, onChange, onSubmit }: ApiKeyModalProps) {
  // Ollama needs its server URL rather than a secret, so it is shown as typed.
  const isServerUrl = provider === 'ollama';
  return (
    <Box flexDirection="column" marginTop={1}>
      <Text color="yellow" bold>
        {isServerUrl ? 'Server URL' : 'API key'} required for {provider}
      </Text>
      <Text dimColor>
        Enter your {getEnvKeyName(provider)}
        {isServerUrl ? ' (for example http://localhost:11434)' : ''}:
      </Text>
      <Box marginTop={1}>
        <Text color="cyan">{'>'} </Text>
        <TextInput
          value={value}
          onChange={onChange}
          onSubmit={onSubmit}
          mask={isServerUrl ? undefined : '*'}
        />
      </Box>
      <Text dimColor>Press Enter to save, or Esc to cancel</Text>
    </Box>
  );
}
