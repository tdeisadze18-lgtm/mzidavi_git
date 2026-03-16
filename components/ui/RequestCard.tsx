import { View, Text, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { TransportRequest } from '@/types/request';
import { CargoTypeLabels } from '@/types/request';
import { StatusBadge } from './StatusBadge';

interface RequestCardProps {
  request: TransportRequest;
  onPress?: () => void;
  /** Show driver-specific info vs. customer-specific info */
  variant?: 'customer' | 'driver';
}

export function RequestCard({ request, onPress, variant = 'customer' }: RequestCardProps) {
  return (
    <Pressable
      onPress={onPress}
      className="mb-4 rounded-[24px] border border-surface-border bg-white p-5 shadow-sm active:scale-[0.98] active:bg-surface-tertiary"
    >
      {/* Header: Route + Status */}
      <View className="mb-4 flex-row items-start justify-between">
        <View className="mr-3 flex-1">
          <View className="flex-row items-center mb-1">
            <View className="mr-3 h-3 w-3 rounded-full border-2 border-white bg-accent shadow-sm" />
            <Text className="flex-1 text-sm font-bold text-charcoal" numberOfLines={1}>
              {request.fromCity}
            </Text>
          </View>
          <View className="ml-[5px] h-3 border-l-2 border-dashed border-surface-border my-0.5" />
          <View className="flex-row items-center mt-1">
            <View className="mr-3 h-3 w-3 rounded-full border-2 border-white bg-success shadow-sm" />
            <Text className="flex-1 text-sm font-bold text-charcoal" numberOfLines={1}>
              {request.toCity}
            </Text>
          </View>
        </View>
        <StatusBadge status={request.status} />
      </View>

      {/* Cargo Info */}
      <View className="mb-4 flex-row items-start bg-surface-secondary rounded-2xl p-3 border border-surface-border">
        <View className="mr-3 mt-0.5 rounded-full bg-brand-50 h-8 w-8 items-center justify-center border border-brand-100">
          <Ionicons name="cube" size={16} color="#0F2B5B" />
        </View>
        <View className="flex-1">
           <Text className="text-xs font-bold text-charcoal-light uppercase tracking-wider mb-1">
             {CargoTypeLabels[request.cargoType]}
           </Text>
           <Text className="text-sm font-medium text-charcoal leading-5" numberOfLines={2}>
             {request.cargoDescription || 'ტვირთის აღწერა არ არის'}
           </Text>
        </View>
      </View>

      {/* Footer: Price + Date + Person */}
      <View className="flex-row items-center justify-between pt-1">
        <View className="flex-row items-center">
          <Text className="text-xl font-bold text-success">{request.price}₾</Text>
        </View>

        <View className="flex-row items-center bg-surface-secondary px-3 py-1.5 rounded-full border border-surface-border">
          <Ionicons name="time" size={14} color="#64748B" />
          <Text className="ml-1.5 text-xs font-bold text-charcoal-light">{request.preferredDate}</Text>
        </View>

        {variant === 'driver' && request.customerName ? (
          <View className="flex-row items-center bg-brand-50 px-3 py-1.5 rounded-full border border-brand-100">
            <Ionicons name="person" size={12} color="#3B82F6" />
            <Text className="ml-1.5 text-xs font-bold text-brand-900" numberOfLines={1}>
              {request.customerName}
            </Text>
          </View>
        ) : null}

        {variant === 'customer' && request.driverName ? (
          <View className="flex-row items-center bg-success-50 px-3 py-1.5 rounded-full border border-success-200">
            <Ionicons name="car" size={14} color="#10B981" />
            <Text className="ml-1.5 text-xs font-bold text-success-dark" numberOfLines={1}>
              {request.driverName}
            </Text>
          </View>
        ) : null}
      </View>
    </Pressable>
  );
}
