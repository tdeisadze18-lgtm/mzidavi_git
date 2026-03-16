import { TextInput, View, Text, type TextInputProps } from 'react-native';
import { useState } from 'react';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  containerClassName?: string;
}

export function Input({ label, error, containerClassName, className, ...props }: InputProps) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View className={`mb-5 ${containerClassName ?? ''}`}>
      {label && <Text className="mb-2 text-sm font-bold text-charcoal">{label}</Text>}
      <TextInput
        className={`rounded-2xl border-2 px-5 py-4 text-base font-medium text-charcoal shadow-sm ${
          error 
            ? 'border-danger bg-danger-50 text-danger-dark' 
            : isFocused 
              ? 'border-brand-500 bg-white' 
              : 'border-surface-border bg-surface-tertiary'
        } ${className ?? ''}`}
        placeholderTextColor={error ? '#EF4444' : '#94A3B8'}
        onFocus={(e) => {
          setIsFocused(true);
          props.onFocus?.(e);
        }}
        onBlur={(e) => {
          setIsFocused(false);
          props.onBlur?.(e);
        }}
        {...props}
      />
      {error ? <Text className="mt-1.5 text-xs font-medium text-danger">{error}</Text> : null}
    </View>
  );
}
