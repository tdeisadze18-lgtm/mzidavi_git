import { View, Text, ScrollView, Pressable, Alert } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRequestStore } from '@/store/requestStore';
import { useAuthStore } from '@/store/authStore';
import { CargoTypeLabels, type RequestStatus } from '@/types/request';
import { StatusBadge } from '@/components/ui/StatusBadge';

export default function DriverJobDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  
  const getRequestById = useRequestStore((s) => s.getRequestById);
  const updateStatus = useRequestStore((s) => s.updateStatus);
  const user = useAuthStore((s) => s.user);
  
  const request = getRequestById(id);

  if (!request) {
    return (
      <View className="flex-1 items-center justify-center bg-surface-secondary" style={{ paddingTop: insets.top }}>
        <Text className="text-base font-bold text-charcoal">შეკვეთა ვერ მოიძებნა</Text>
        <Pressable onPress={() => router.back()} className="mt-6 rounded-2xl bg-brand-900 px-8 py-4">
          <Text className="text-white font-bold">უკან დაბრუნება</Text>
        </Pressable>
      </View>
    );
  }

  const isMyJob = request.driverId === (user?.id || 'd1');
  const isAvailable = request.status === 'published' || request.status === 'pending_driver';

  const handleUpdateStatus = (newStatus: RequestStatus) => {
    updateStatus(id, newStatus, user?.id || 'd1', user?.name || 'დავით კაპანაძე');
  };

  const getActionButtons = () => {
    if (isAvailable) {
      return (
        <Pressable
          onPress={() => handleUpdateStatus('accepted')}
          className="mt-6 flex-row items-center justify-center rounded-2xl bg-brand-900 py-[18px] active:bg-brand-800 shadow-lg shadow-brand-900/20"
        >
          <Text className="text-base font-bold text-white tracking-wide">შეკვეთის მიღება</Text>
          <Ionicons name="flash" size={18} color="#FBBF24" className="ml-2" style={{ marginLeft: 8 }} />
        </Pressable>
      );
    }
    
    if (isMyJob) {
      if (request.status === 'accepted') {
        return (
          <Pressable
            onPress={() => handleUpdateStatus('driver_on_way')}
            className="mt-6 flex-row items-center justify-center rounded-2xl bg-accent py-[18px] active:bg-accent-dark shadow-md"
          >
            <Ionicons name="navigate" size={20} color="#FFFFFF" style={{ marginRight: 8 }} />
            <Text className="text-base font-bold text-white tracking-wide">გზაში გასვლა</Text>
          </Pressable>
        );
      }
      if (request.status === 'driver_on_way') {
        return (
          <Pressable
            onPress={() => handleUpdateStatus('loading_done')}
            className="mt-6 flex-row items-center justify-center rounded-2xl bg-purple-600 py-[18px] active:bg-purple-700 shadow-md"
          >
            <Ionicons name="cube" size={20} color="#FFFFFF" style={{ marginRight: 8 }} />
            <Text className="text-base font-bold text-white tracking-wide">ჩატვირთვა დასრულებულია</Text>
          </Pressable>
        );
      }
      if (request.status === 'loading_done') {
        return (
          <Pressable
            onPress={() => handleUpdateStatus('in_transit')}
            className="mt-6 flex-row items-center justify-center rounded-2xl bg-blue-600 py-[18px] active:bg-blue-700 shadow-md"
          >
            <Ionicons name="bus" size={20} color="#FFFFFF" style={{ marginRight: 8 }} />
            <Text className="text-base font-bold text-white tracking-wide">ტვირთის წაღება</Text>
          </Pressable>
        );
      }
      if (request.status === 'in_transit') {
        return (
          <Pressable
            onPress={() => handleUpdateStatus('delivered')}
            className="mt-6 flex-row items-center justify-center rounded-2xl bg-brand-900 py-[18px] active:bg-brand-800 shadow-md"
          >
            <Ionicons name="location" size={20} color="#FFFFFF" style={{ marginRight: 8 }} />
            <Text className="text-base font-bold text-white tracking-wide">დანიშნულების ადგილზე ვარ</Text>
          </Pressable>
        );
      }
      if (request.status === 'delivered') {
        return (
          <Pressable
            onPress={() => handleUpdateStatus('completed')}
            className="mt-6 flex-row items-center justify-center rounded-2xl bg-success py-[18px] active:bg-emerald-600 shadow-md shadow-success/20"
          >
            <Ionicons name="checkmark-circle" size={22} color="#FFFFFF" style={{ marginRight: 8 }} />
            <Text className="text-base font-bold text-white tracking-wide">მიწოდება დასრულებულია</Text>
          </Pressable>
        );
      }
    }
    return null;
  };

  return (
    <View className="flex-1 bg-surface-secondary">
      {/* Header */}
      <View
        className="flex-row items-center justify-between border-b border-surface-border bg-white px-4 pb-4 shadow-sm z-10"
        style={{ paddingTop: insets.top + 8 }}
      >
        <View className="flex-row items-center">
          <Pressable
            onPress={() => router.back()}
            className="mr-3 h-10 w-10 items-center justify-center rounded-full bg-surface-tertiary active:bg-surface-border"
          >
            <Ionicons name="arrow-back" size={22} color="#1E293B" />
          </Pressable>
          <View>
             <Text className="text-xs font-bold text-charcoal-lighter uppercase">შეკვეთა</Text>
             <Text className="text-base font-bold text-charcoal">#{request.id.slice(-6).toUpperCase()}</Text>
          </View>
        </View>
        <StatusBadge status={request.status} />
      </View>

      <ScrollView 
        className="flex-1 px-4 pt-4 pb-32" 
        showsVerticalScrollIndicator={false}
      >
        {/* Earnings Card */}
        <View className="mb-4 rounded-3xl bg-brand-900 p-6 flex-row items-center justify-between shadow-lg shadow-brand-900/20">
          <View>
            <Text className="text-brand-200 text-sm mb-1">ანაზღაურება</Text>
            <Text className="text-white text-3xl font-bold">{request.price} ₾</Text>
          </View>
          <View className="bg-white/20 h-14 w-14 rounded-full flex items-center justify-center">
             <Ionicons name="wallet-outline" size={28} color="#FFFFFF" />
          </View>
        </View>

        {/* Customer Info (Visible when driving) */}
        {(isMyJob || request.status === 'completed') && (
          <View className="mb-4 rounded-3xl border border-surface-border bg-white p-5 flex-row items-center shadow-sm">
            <View className="mr-4 h-14 w-14 items-center justify-center rounded-full bg-accent-50 border border-accent-100">
              <Ionicons name="person" size={24} color="#3B82F6" />
            </View>
            <View className="flex-1">
              <Text className="text-xs text-charcoal-lighter mb-0.5">კლიენტი</Text>
              <Text className="text-base font-bold text-charcoal">{request.customerName}</Text>
              <Text className="text-xs text-brand-900 font-medium mt-1">დადასტურებული მომხმარებელი</Text>
            </View>
            {request.status !== 'completed' && request.status !== 'cancelled' && (
              <Pressable className="h-12 w-12 items-center justify-center rounded-full bg-success-light">
                <Ionicons name="call" size={24} color="#10B981" />
              </Pressable>
            )}
          </View>
        )}

        {/* Cargo Detail Card */}
        <View className="mb-4 rounded-3xl border border-surface-border bg-white p-6 shadow-sm">
          <View className="mb-6 flex-row items-center">
             <View className="h-10 w-10 bg-brand-50 rounded-full items-center justify-center mr-3">
               <Ionicons name="cube" size={20} color="#0F2B5B" />
             </View>
             <View className="flex-1">
               <Text className="text-xs text-charcoal-lighter">კატეგორია</Text>
               <Text className="text-base font-bold text-charcoal">{CargoTypeLabels[request.cargoType]}</Text>
             </View>
             <View className="items-end">
               <Text className="text-xs text-charcoal-lighter">დრო</Text>
               <Text className="text-sm font-bold text-charcoal">{request.preferredDate}</Text>
               {request.preferredTime && <Text className="text-xs text-charcoal">{request.preferredTime}</Text>}
             </View>
          </View>

          {/* Logistics Route Map */}
          {/* Interactive Map Mockup */}
          <View className="mb-6 overflow-hidden rounded-3xl border border-surface-border bg-brand-50 relative h-64 shadow-sm">
             {/* Map Grid Background Mock */}
            <View className="absolute inset-0 opacity-10 flex-row flex-wrap">
               {Array.from({length: 48}).map((_, i) => (
                 <View key={i} className="w-[16.66%] h-[16.66%] border-r border-b border-brand-900" />
               ))}
            </View>

            {/* Route Line */}
            <View className="absolute left-[30%] bottom-[30%] right-[30%] top-[30%] border-l-4 border-b-4 border-accent rounded-bl-3xl z-0" />

            {/* A & B Points with Tooltips */}
            <View className="absolute left-[25%] top-[25%] items-center z-10">
               <View className="bg-accent px-3 py-1 rounded-full shadow-sm mb-1 border border-white">
                  <Text className="text-[10px] font-bold text-white uppercase">პიკაპი (A)</Text>
               </View>
               <View className="h-4 w-4 rounded-full bg-accent border-2 border-white shadow-sm" />
            </View>

            <View className="absolute right-[25%] bottom-[25%] items-center z-10">
               <View className="bg-success px-3 py-1 rounded-full shadow-sm mb-1 border border-white">
                  <Text className="text-[10px] font-bold text-white uppercase">დანიშნულება (B)</Text>
               </View>
               <View className="h-4 w-4 rounded-full bg-success border-2 border-white shadow-sm" />
            </View>

            {/* Driver Icon Position Mock */}
            {request.status === 'driver_on_way' && (
              <View className="absolute left-[25%] top-[40%] h-10 w-10 bg-white rounded-full items-center justify-center shadow-lg border border-brand-100 z-20">
                <Ionicons name="car" size={20} color="#0F2B5B" />
              </View>
            )}

            {/* Navigation Overlay */}
            <View className="absolute top-4 right-4 flex-col gap-2">
               <Pressable className="h-10 w-10 bg-white rounded-xl items-center justify-center shadow-sm border border-surface-border">
                  <Ionicons name="add" size={20} color="#475569" />
               </Pressable>
               <Pressable className="h-10 w-10 bg-white rounded-xl items-center justify-center shadow-sm border border-surface-border">
                  <Ionicons name="remove" size={20} color="#475569" />
               </Pressable>
            </View>

            <View className="absolute bottom-4 left-4 right-4 flex-row justify-between items-center">
               <View className="bg-brand-900 px-4 py-2.5 rounded-2xl flex-row items-center border border-white/20">
                  <Ionicons name="time" size={14} color="#FFFFFF" />
                  <Text className="text-white text-xs font-bold ml-2">24 წთ. / 14 კმ</Text>
               </View>
               <Pressable className="h-12 w-12 bg-accent rounded-2xl items-center justify-center shadow-lg border-2 border-white active:scale-95">
                  <Ionicons name="navigate" size={24} color="#FFFFFF" />
               </Pressable>
            </View>
          </View>

          {/* Logistics Summary Cards */}
          <View className="flex-row gap-3 mb-6">
             <View className="flex-1 bg-surface-secondary rounded-2xl p-4 border border-surface-border">
                <View className="flex-row items-center mb-1">
                   <View className="h-2 w-2 rounded-full bg-accent mr-2" />
                   <Text className="text-xs font-bold text-accent uppercase tracking-wider">საიდან</Text>
                </View>
                <Text className="text-sm font-bold text-charcoal">{request.fromCity}</Text>
                <Text className="text-xs text-charcoal-light mt-1" numberOfLines={1}>{request.fromAddress}</Text>
             </View>
             <View className="flex-1 bg-surface-secondary rounded-2xl p-4 border border-surface-border">
                <View className="flex-row items-center mb-1">
                   <View className="h-2 w-2 rounded-full bg-success mr-2" />
                   <Text className="text-xs font-bold text-success uppercase tracking-wider">სად</Text>
                </View>
                <Text className="text-sm font-bold text-charcoal">{request.toCity}</Text>
                <Text className="text-xs text-charcoal-light mt-1" numberOfLines={1}>{request.toAddress}</Text>
             </View>
          </View>

          <View className="mb-4">
             <Text className="text-sm font-bold text-charcoal mb-2">ტვირთის აღწერა</Text>
             <Text className="text-sm text-charcoal-light leading-5">{request.cargoDescription || 'აღწერა არ არის მოწოდებული.'}</Text>
          </View>

          {/* Extra flags */}
          <View className="flex-row flex-wrap mt-2 pt-4 border-t border-surface-border">
             {request.estimatedWeight && (
                <View className="bg-surface-secondary px-3 py-1.5 rounded-lg border border-surface-border mr-2 mb-2 flex-row items-center">
                   <Ionicons name="scale" size={14} color="#475569" className="mr-1" />
                   <Text className="text-xs font-bold text-charcoal">წონა: {request.estimatedWeight} კგ</Text>
                </View>
             )}
             {request.workersNeeded && (
                <View className="bg-brand-50 px-3 py-1.5 rounded-lg border border-brand-100 mr-2 mb-2 flex-row items-center">
                   <Ionicons name="people" size={14} color="#0F2B5B" className="mr-1" />
                   <Text className="text-xs font-bold text-brand-900">საჭიროა მუშა</Text>
                </View>
             )}
             {request.floorNumber && (
                <View className="bg-surface-secondary px-3 py-1.5 rounded-lg border border-surface-border mr-2 mb-2 flex-row items-center">
                   <Text className="text-xs font-bold text-charcoal">სართული: {request.floorNumber}</Text>
                </View>
             )}
             {request.hasElevator !== undefined && (
                <View className={`px-3 py-1.5 rounded-lg border flex-row items-center mr-2 mb-2 ${request.hasElevator ? 'bg-success-50 border-success-200' : 'bg-danger-50 border-danger-200'}`}>
                   <Text className={`text-xs font-bold ${request.hasElevator ? 'text-success-dark' : 'text-danger-dark'}`}>
                     {request.hasElevator ? 'ლიფტით' : 'ულიფტოდ'}
                   </Text>
                </View>
             )}
          </View>
        </View>

        {request.note && (
           <View className="mb-4 rounded-3xl border border-surface-border bg-warning-50 p-5 shadow-sm">
             <View className="flex-row items-center mb-2">
                <Ionicons name="information-circle" size={18} color="#D97706" />
                <Text className="text-sm font-bold text-warning-dark ml-1.5">შენიშვნა კლიენტისგან</Text>
             </View>
             <Text className="text-sm text-warning-dark leading-5">{request.note}</Text>
           </View>
        )}
      </ScrollView>

      {/* Floating Action Button area */}
      <View 
        className="absolute bottom-0 left-0 right-0 bg-white border-t border-surface-border px-6 pt-2 pb-6 shadow-[0_-10px_20px_rgba(0,0,0,0.05)] z-20"
        style={{ paddingBottom: Math.max(insets.bottom, 24) }}
      >
        {getActionButtons()}
      </View>
    </View>
  );
}
