import { View, Text, ScrollView, Pressable, Alert } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRequestStore } from '@/store/requestStore';
import { CargoTypeLabels, type RequestStatus } from '@/types/request';
import { StatusBadge } from '@/components/ui/StatusBadge';

// Helper to determine active steps in Timeline
const STATUS_STAGES = [
  { id: 'published', label: 'გამოქვეყნებული', icon: 'document-text' },
  { id: 'accepted', label: 'მძღოლი ნაპოვნია', icon: 'person' },
  { id: 'in_transit', label: 'გზაშია', icon: 'bus' },
  { id: 'completed', label: 'დასრულებული', icon: 'checkmark-circle' },
];

const getStageIndex = (status: RequestStatus) => {
  if (status === 'draft') return -1;
  if (status === 'published' || status === 'pending_driver') return 0;
  if (status === 'accepted' || status === 'driver_on_way' || status === 'loading_done') return 1;
  if (status === 'in_transit' || status === 'delivered') return 2;
  if (status === 'completed') return 3;
  return -1; // Fallback or cancelled
};

export default function CustomerOrderDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  
  const getRequestById = useRequestStore((s) => s.getRequestById);
  const updateStatus = useRequestStore((s) => s.updateStatus);
  const request = getRequestById(id);

  if (!request) {
    return (
      <View className="flex-1 items-center justify-center bg-white" style={{ paddingTop: insets.top }}>
        <Text className="text-base text-charcoal">შეკვეთა ვერ მოიძებნა</Text>
        <Pressable onPress={() => router.back()} className="mt-4 rounded-xl bg-brand-900 px-6 py-3">
          <Text className="text-white font-bold">უკან დაბრუნება</Text>
        </Pressable>
      </View>
    );
  }

  const currentStageIndex = getStageIndex(request.status);
  const isCancelled = request.status === 'cancelled';

  const handleCancelClick = () => {
    Alert.alert(
      'შეკვეთის გაუქმება',
      'ნამდვილად გსურთ ამ შეკვეთის გაუქმება?',
      [
        { text: 'არა', style: 'cancel' },
        { 
          text: 'კი, გაუქმება', 
          style: 'destructive',
          onPress: () => {
            updateStatus(request.id, 'cancelled');
            router.back();
          }
        },
      ]
    );
  };

  return (
    <View className="flex-1 bg-surface-secondary">
      {/* Header */}
      <View
        className="flex-row items-center border-b border-surface-border bg-white px-4 pb-4 shadow-sm z-10"
        style={{ paddingTop: insets.top + 8 }}
      >
        <Pressable
          onPress={() => router.back()}
          className="mr-3 h-10 w-10 items-center justify-center rounded-full bg-surface-tertiary active:bg-surface-border"
        >
          <Ionicons name="arrow-back" size={22} color="#1E293B" />
        </Pressable>
        <View className="flex-1">
          <Text className="text-sm font-medium text-charcoal-lighter">ტრეკინგის კოდი</Text>
          <Text className="text-lg font-bold text-charcoal">#{request.id.slice(-6).toUpperCase()}</Text>
        </View>
      </View>

      <ScrollView className="flex-1 px-4 pt-4 pb-20" showsVerticalScrollIndicator={false}>
        
        {/* Timeline Status Card */}
        <View className="mb-4 rounded-3xl border border-surface-border bg-white p-6 shadow-sm">
          {!isCancelled ? (
            <View className="flex-row justify-between relative mt-2 mb-6">
              {/* Connecting Line background */}
              <View className="absolute left-6 right-6 top-[18px] h-1 bg-surface-tertiary rounded-full z-0" />
              {/* Connecting Line active */}
              {currentStageIndex > 0 && (
                <View 
                  className="absolute left-6 h-1 bg-brand-900 rounded-full z-0 transition-all duration-300"
                  style={{ width: `${(Math.min(currentStageIndex, STATUS_STAGES.length - 1) / (STATUS_STAGES.length - 1)) * 100}%` }}
                />
              )}

              {STATUS_STAGES.map((stage, i) => {
                const isActive = i <= currentStageIndex;
                const isCurrent = i === currentStageIndex;
                return (
                  <View key={stage.id} className="items-center z-10 w-[60px]">
                    <View className={`h-10 w-10 rounded-full items-center justify-center mb-2 border-4 border-white ${
                      isActive ? 'bg-brand-900' : 'bg-surface-tertiary'
                    }`}>
                      <Ionicons name={stage.icon as any} size={18} color={isActive ? '#FFFFFF' : '#94A3B8'} />
                    </View>
                    <Text className={`text-[10px] uppercase text-center font-bold tracking-wider ${
                      isCurrent ? 'text-brand-900' : (isActive ? 'text-charcoal' : 'text-charcoal-lighter')
                    }`}>
                      {stage.label}
                    </Text>
                  </View>
                );
              })}
            </View>
          ) : (
            <View className="items-center mb-5">
              <View className="h-16 w-16 bg-danger-50 rounded-full items-center justify-center mb-3">
                 <Ionicons name="close" size={32} color="#EF4444" />
              </View>
              <Text className="text-lg font-bold text-danger">შეკვეთა გაუქმებულია</Text>
            </View>
          )}

          <View className="flex-row items-center justify-between border-t border-surface-border pt-4">
            <Text className="text-sm font-semibold text-charcoal">მიმდინარე სტატუსი</Text>
            <StatusBadge status={request.status} />
          </View>
        </View>

        {/* Live Tracking Map Preview */}
        {!isCancelled && request.status !== 'draft' && (
          <View className="mb-4 overflow-hidden rounded-3xl border border-surface-border bg-brand-50 relative h-56 shadow-sm">
            {/* Map Grid Background Mock */}
            <View className="absolute inset-0 opacity-10 flex-row flex-wrap">
               {Array.from({length: 48}).map((_, i) => (
                 <View key={i} className="w-[16.66%] h-[16.66%] border-r border-b border-brand-900" />
               ))}
            </View>
            
            {/* Dotted Route Line connecting A to B horizontally */}
            <View className="absolute left-[20%] right-[20%] top-1/2 mt-1 border-t-[3px] border-dashed border-brand-300 transform -rotate-[15deg]" />
            
            {/* Markers */}
            <View className="absolute left-[15%] top-1/2 mt-3 -ml-3 h-6 w-6 rounded-full bg-accent border-4 border-white shadow-sm items-center justify-center z-10" />
            <Text className="absolute left-[15%] top-[60%] mt-2 -ml-4 text-[10px] font-bold text-brand-900">A (საიდან)</Text>

            <View className="absolute right-[15%] top-1/2 -mt-5 -mr-3 h-6 w-6 rounded-full bg-success border-4 border-white shadow-sm items-center justify-center z-10" />
            <Text className="absolute right-[15%] top-[30%] mt-1 -mr-3 text-[10px] font-bold text-brand-900">B (სად)</Text>
            
            {/* Active Driver Marker */}
            {['accepted', 'driver_on_way', 'loading_done', 'in_transit'].includes(request.status) && (
              <View className="absolute left-[45%] top-1/2 -mt-5 h-12 w-12 bg-white rounded-full items-center justify-center shadow-lg shadow-charcoal/20 border border-surface-border z-20">
                <Ionicons name="bus" size={24} color="#0F2B5B" />
              </View>
            )}

            {/* Float Controls */}
            <View className="absolute bottom-3 left-3 right-3 flex-row justify-between items-center z-30">
               <View className="bg-white/95 backdrop-blur-md px-4 py-2 rounded-2xl border border-surface-border shadow-sm flex-row items-center">
                 <View className="h-2 w-2 rounded-full bg-success mr-2 animate-pulse" />
                 <Text className="text-xs font-bold text-charcoal tracking-wide">ცოცხალი ტრეკინგი</Text>
               </View>
               <Pressable className="h-10 w-10 bg-white shadow-sm rounded-full items-center justify-center border border-surface-border active:scale-95">
                 <Ionicons name="scan" size={18} color="#0F2B5B" />
               </Pressable>
            </View>
          </View>
        )}

        {/* Cargo Summary Card */}
        <View className="mb-4 rounded-3xl border border-surface-border bg-white p-5 shadow-sm">
          <View className="mb-3 flex-row items-center border-b border-surface-border pb-3">
             <View className="h-10 w-10 bg-brand-50 rounded-full items-center justify-center mr-3">
               <Ionicons name="cube" size={20} color="#0F2B5B" />
             </View>
             <View>
               <Text className="text-xs text-charcoal-lighter">მომსახურების ტიპი</Text>
               <Text className="text-base font-bold text-charcoal">{CargoTypeLabels[request.cargoType]}</Text>
             </View>
          </View>
          <Text className="text-sm leading-5 text-charcoal mb-4">
            {request.cargoDescription || 'ტვირთის აღწერა არ არის მითითებული'}
          </Text>

          {/* Locations */}
          <View className="mb-4 bg-surface-secondary rounded-2xl p-4">
             <View className="flex-row items-start mb-4">
                <View className="mt-1 h-3 w-3 rounded-full bg-accent border-2 border-white shadow-sm mr-3" />
                <View className="flex-1">
                  <Text className="text-xs text-charcoal-lighter">საიდან</Text>
                  <Text className="text-sm font-bold text-charcoal">{request.fromCity}</Text>
                  <Text className="text-xs text-charcoal-light">{request.fromAddress}</Text>
                </View>
             </View>
             <View className="flex-row items-start">
                <View className="mt-1 h-3 w-3 rounded-full bg-success border-2 border-white shadow-sm mr-3" />
                <View className="flex-1">
                  <Text className="text-xs text-charcoal-lighter">სად</Text>
                  <Text className="text-sm font-bold text-charcoal">{request.toCity}</Text>
                  <Text className="text-xs text-charcoal-light">{request.toAddress}</Text>
                </View>
             </View>
          </View>

          {/* Timing details */}
          <View className="flex-row divide-x divide-surface-border">
             <View className="flex-1 pr-4">
               <Text className="text-xs text-charcoal-lighter mb-1">თარიღი</Text>
               <Text className="text-sm font-medium text-charcoal">{request.preferredDate}</Text>
             </View>
             <View className="flex-1 pl-4">
               <Text className="text-xs text-charcoal-lighter mb-1">ფასი</Text>
               <Text className="text-base font-bold text-success">{request.price} ₾</Text>
             </View>
          </View>
        </View>

        {/* Driver Info Card */}
        {request.driverId && (
          <View className="mb-4 rounded-3xl border border-surface-border bg-white p-5 shadow-sm">
            <Text className="text-sm font-bold text-charcoal mb-4">მძღოლის ინფორმაცია</Text>
            <View className="flex-row items-center">
               <View className="h-14 w-14 bg-accent-50 rounded-full items-center justify-center mr-4 border border-accent-100">
                 <Ionicons name="person" size={24} color="#3B82F6" />
               </View>
               <View className="flex-1">
                 <Text className="text-base font-bold text-charcoal">{request.driverName}</Text>
                 <View className="flex-row items-center mt-1">
                    <Ionicons name="star" size={14} color="#F59E0B" />
                    <Text className="text-xs font-bold text-charcoal ml-1">4.9</Text>
                 </View>
               </View>
               <Pressable className="h-12 w-12 bg-success-light rounded-full items-center justify-center">
                  <Ionicons name="call" size={24} color="#059669" />
               </Pressable>
            </View>
          </View>
        )}

        {/* Support & Actions */}
        <Pressable 
          onPress={() => router.push('/(customer)/profile/support')}
          className="mb-4 flex-row items-center justify-center rounded-2xl border border-surface-border bg-white py-4 active:bg-surface-tertiary"
        >
           <Ionicons name="help-buoy" size={20} color="#0F2B5B" />
           <Text className="ml-2 text-sm font-bold text-charcoal">დახმარება</Text>
        </Pressable>

        {(!request.driverId || request.status === 'published' || request.status === 'pending_driver') && !isCancelled && (
           <Pressable 
             onPress={handleCancelClick}
             className="mb-8 flex-row items-center justify-center rounded-2xl bg-danger-50 py-4 active:bg-danger-100"
           >
              <Text className="text-sm font-bold text-danger">შეკვეთის გაუქმება</Text>
           </Pressable>
        )}
      </ScrollView>
    </View>
  );
}
