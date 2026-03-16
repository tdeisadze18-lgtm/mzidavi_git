import { Pressable, Text, type PressableProps } from 'react-native';

interface ButtonProps extends PressableProps {
  title: string;
  variant?: 'primary' | 'secondary' | 'outline';
  className?: string;
}

const variantStyles = {
  primary: 'bg-primary-600 active:bg-primary-700',
  secondary: 'bg-gray-600 active:bg-gray-700',
  outline: 'border border-primary-600 bg-transparent active:bg-primary-50',
} as const;

const textStyles = {
  primary: 'text-white',
  secondary: 'text-white',
  outline: 'text-primary-600',
} as const;

/**
 * Styled pressable button with variant support.
 */
export function Button({ title, variant = 'primary', className, ...props }: ButtonProps) {
  return (
    <Pressable
      className={`items-center justify-center rounded-xl px-6 py-3 ${variantStyles[variant]} ${className ?? ''}`}
      {...props}
    >
      <Text className={`text-base font-semibold ${textStyles[variant]}`}>{title}</Text>
    </Pressable>
  );
}
