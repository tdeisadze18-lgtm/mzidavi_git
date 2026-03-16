import { View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface EmptyStateProps {
  icon?: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle?: string;
  className?: string;
}

export function EmptyState({ icon = 'document-text-outline', title, subtitle, className }: EmptyStateProps) {
  return (
    <View className={`flex-1 items-center justify-center px-8 py-16 ${className ?? ''}`}>
      <View className="mb-6 h-32 w-32 items-center justify-center rounded-full bg-brand-50 border-[6px] border-white shadow-sm relative">
        <View className="absolute top-0 left-0 h-full w-full rounded-full border border-brand-100/50" />
        <View className="h-20 w-20 items-center justify-center rounded-full bg-white shadow-sm border border-brand-50">
           <Ionicons name={icon} size={36} color="#0F2B5B" />
        </View>
      </View>
      
      <Text className="mb-2 text-center text-xl font-bold text-charcoal">{title}</Text>
      
      {subtitle ? (
        <Text className="text-center text-sm leading-6 text-charcoal-lighter max-w-[260px]">{subtitle}</Text>
      ) : null}
    </View>
  );
}
