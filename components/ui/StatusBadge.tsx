import { View, Text } from 'react-native';
import type { RequestStatus } from '@/types/request';
import { StatusLabels } from '@/types/request';

const statusStyles: Record<RequestStatus, { bg: string; text: string; border: string }> = {
  draft: { bg: 'bg-surface-secondary', text: 'text-charcoal-light', border: 'border-surface-border' },
  published: { bg: 'bg-brand-50', text: 'text-brand-900', border: 'border-brand-200' },
  pending_driver: { bg: 'bg-warning-50', text: 'text-warning-dark', border: 'border-warning-200' },
  accepted: { bg: 'bg-accent-50', text: 'text-accent-dark', border: 'border-accent-200' },
  driver_on_way: { bg: 'bg-indigo-50', text: 'text-indigo-700', border: 'border-indigo-200' },
  loading_done: { bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-200' },
  in_transit: { bg: 'bg-sky-50', text: 'text-sky-700', border: 'border-sky-200' },
  delivered: { bg: 'bg-success-50', text: 'text-success-dark', border: 'border-success-200' },
  completed: { bg: 'bg-success-50', text: 'text-success-dark', border: 'border-success-200' },
  cancelled: { bg: 'bg-danger-50', text: 'text-danger-dark', border: 'border-danger-200' },
};

interface StatusBadgeProps {
  status: RequestStatus;
  dot?: boolean;
}

export function StatusBadge({ status, dot = true }: StatusBadgeProps) {
  const style = statusStyles[status];

  return (
    <View className={`rounded-xl border flex-row items-center px-2.5 py-1 shadow-sm ${style.bg} ${style.border}`}>
      {dot && (
        <View className={`w-1.5 h-1.5 rounded-full mr-1.5 opacity-80 ${
          status === 'completed' || status === 'delivered' ? 'bg-success' :
          status === 'cancelled' ? 'bg-danger' :
          status === 'pending_driver' ? 'bg-warning' :
          'bg-brand-500'
        }`} />
      )}
      <Text className={`text-[11px] font-bold uppercase tracking-wider ${style.text}`}>
        {StatusLabels[status]}
      </Text>
    </View>
  );
}
