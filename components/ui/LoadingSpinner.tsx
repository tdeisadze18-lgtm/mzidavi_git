import { ActivityIndicator, View } from 'react-native';

interface LoadingSpinnerProps {
  /** Size of the spinner. Defaults to 'large'. */
  size?: 'small' | 'large';
  /** Optional Tailwind class names for the wrapper view. */
  className?: string;
}

/**
 * A centered loading spinner component.
 * Uses NativeWind classes for layout.
 */
export function LoadingSpinner({ size = 'large', className }: LoadingSpinnerProps) {
  return (
    <View className={`flex-1 items-center justify-center ${className ?? ''}`}>
      <ActivityIndicator size={size} />
    </View>
  );
}
