import { useState, useMemo } from 'react';
import { View, Text, ScrollView, Pressable, Switch } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { useRequestStore } from '@/store/requestStore';
import { useAuthStore } from '@/store/authStore';
import { RequestCard } from '@/components/ui/RequestCard';

export default function DriverHomeScreen() {
  const insets = useSafeAreaInsets();
  const user = useAuthStore((s) => s.user);
  
  const [isOnline, setIsOnline] = useState(true);

  const requests = useRequestStore((s) => s.requests);
  const driverJobs = useMemo(() => requests.filter(r => r.driverId === (user?.id || 'd1')), [requests, user?.id]);
  
  const activeJobs = useMemo(() => 
    driverJobs.filter((j) => ['accepted', 'driver_on_way', 'loading_done', 'in_transit', 'delivered'].includes(j.status)),
    [driverJobs]
  );

  const completedJobs = useMemo(() => driverJobs.filter((j) => j.status === 'completed'), [driverJobs]);

  const todayEarnings = useMemo(() => completedJobs.reduce((sum, j) => sum + j.price, 0), [completedJobs]);
  const weekEarnings = useMemo(() => todayEarnings + 450, [todayEarnings]); // Using static mock offset instead of random
  const monthEarnings = useMemo(() => weekEarnings + 1200, [weekEarnings]); // Using static mock offset instead of random

  const getFirstName = () => {
    return user?.name?.split(' ')[0] || 'დავით';
  };

  return (
    <View className="flex-1 bg-surface-secondary">
      {/* Premium Dark Header Background */}
      <View
        className="bg-brand-900 px-6 pb-24 pt-6 rounded-b-[40px] z-0 relative"
        style={{ paddingTop: insets.top + 16 }}
      >
        <View className="flex-row items-center justify-between mb-8">
          <View className="flex-row items-center">
            <Pressable
              onPress={() => router.back()}
              className="mr-3 h-10 w-10 items-center justify-center rounded-full bg-white/10 active:bg-white/20"
            >
              <Ionicons name="arrow-back" size={22} color="#FFFFFF" />
            </Pressable>
            <View className="flex-row items-center">
              <View className="mr-3 h-14 w-14 items-center justify-center rounded-full bg-white/10 overflow-hidden border-2 border-white/20">
                <Ionicons name="person" size={24} color="#FFFFFF" />
              </View>
              <View>
                <Text className="text-sm font-semibold text-brand-200">მოგესალმებით</Text>
                <Text className="text-xl font-bold text-white tracking-wide">{getFirstName()}</Text>
              </View>
            </View>
          </View>
          
          <Pressable 
            onPress={() => router.push('/(driver)/notifications')}
            className="h-10 w-10 items-center justify-center rounded-full bg-white/10 relative"
          >
            <View className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-danger border border-brand-900 z-10" />
            <Ionicons name="notifications-outline" size={22} color="#FFFFFF" />
          </Pressable>
        </View>

        {/* Online / Offline Toggle inside Header */}
        <View className="flex-row items-center justify-between bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10">
           <View className="flex-row items-center">
              <View className={`h-3 w-3 rounded-full mr-3 ${isOnline ? 'bg-success' : 'bg-surface-border'}`} />
              <View>
                 <Text className="text-white font-bold text-base">{isOnline ? 'ხაზზე ხართ' : 'შესვენება'}</Text>
                 <Text className="text-brand-200 text-xs mt-0.5">{isOnline ? 'იღებთ ახალ შეკვეთებს' : 'არ იღებთ ახალ შეკვეთებს'}</Text>
              </View>
           </View>
           <Switch
             value={isOnline}
             onValueChange={setIsOnline}
             trackColor={{ false: '#334155', true: '#10B981' }}
             thumbColor="#FFFFFF"
             ios_backgroundColor="#334155"
           />
        </View>
      </View>

      <ScrollView
        className="flex-1 z-10"
        showsVerticalScrollIndicator={false}
      >
        {/* Earnings Overview Card - Layered over header */}
        <View className="-mt-14 px-6 mb-8">
           <View className="bg-white rounded-3xl p-6 shadow-xl shadow-brand-900/10 border border-surface-border">
              <View className="flex-row items-center justify-between border-b border-surface-border pb-4 mb-4">
                 <Text className="text-sm font-bold text-charcoal">შემოსავლები</Text>
                 <Pressable onPress={() => router.push('/(driver)/earnings')}>
                    <Text className="text-xs font-bold text-brand-900">სრულად</Text>
                 </Pressable>
              </View>

              <View className="flex-row items-end justify-between mb-6">
                 <View>
                    <Text className="text-xs text-charcoal-lighter mb-1">დღეს</Text>
                    <Text className="text-3xl font-bold text-success">{todayEarnings} ₾</Text>
                 </View>
                 <View className="h-12 w-12 rounded-full bg-success-50 items-center justify-center">
                    <Ionicons name="wallet-outline" size={24} color="#10B981" />
                 </View>
              </View>

              <View className="flex-row flex-wrap gap-3">
                 <View className="flex-1 bg-surface-secondary rounded-2xl p-3 border border-surface-border">
                    <Text className="text-xs text-charcoal-lighter mb-1">ამ კვირაში</Text>
                    <Text className="text-base font-bold text-charcoal">{weekEarnings} ₾</Text>
                 </View>
                 <View className="flex-1 bg-surface-secondary rounded-2xl p-3 border border-surface-border">
                    <Text className="text-xs text-charcoal-lighter mb-1">ამ თვეში</Text>
                    <Text className="text-base font-bold text-charcoal">{monthEarnings} ₾</Text>
                 </View>
              </View>
           </View>
        </View>

        {/* Find Work CTA */}
        <View className="px-6 mb-8">
           <Pressable 
             onPress={() => router.push('/(driver)/available')}
             className={`flex-row items-center justify-center rounded-2xl p-5 shadow-sm active:scale-95 transition-transform ${
               isOnline ? 'bg-accent border border-accent-dark' : 'bg-surface-tertiary border border-surface-border'
             }`}
           >
              <Ionicons name="search" size={24} color={isOnline ? '#FFFFFF' : '#94A3B8'} />
              <Text className={`ml-3 text-lg font-bold ${isOnline ? 'text-white' : 'text-charcoal-lighter'}`}>
                 ხელმისაწვდომი შეკვეთები
              </Text>
           </Pressable>
        </View>

        {/* Quick Active Jobs */}
        <View className="px-6 mb-8">
          <View className="flex-row items-center justify-between mb-4">
            <Text className="text-lg font-bold text-charcoal">ჩემი მიმდინარე შეკვეთები</Text>
            <Pressable onPress={() => router.push('/(driver)/jobs')}>
              <Text className="text-sm font-bold text-brand-900">ყველა ({activeJobs.length})</Text>
            </Pressable>
          </View>

          {activeJobs.length > 0 ? (
            activeJobs.slice(0, 2).map((job) => (
              <View key={job.id} className="mb-4">
                 <RequestCard 
                   request={job} 
                   variant="driver" 
                   onPress={() => router.push(`/(driver)/jobs/${job.id}`)}
                 />
              </View>
            ))
          ) : (
            <View className="bg-white rounded-2xl p-6 border border-surface-border items-center justify-center py-8">
               <View className="h-14 w-14 rounded-full bg-brand-50 items-center justify-center mb-3">
                 <Ionicons name="briefcase-outline" size={28} color="#0F2B5B" />
               </View>
               <Text className="text-base font-bold text-charcoal text-center mb-1">აქტიური სამუშაო არ გაქვთ</Text>
               <Text className="text-sm text-charcoal-lighter text-center">გადადით "ხელმისაწვდომი" განყოფილებაში ახალი შესრულებისთვის</Text>
            </View>
          )}
        </View>

        {/* Verification Status Banner */}
        <View className="px-6 mb-12">
          <Pressable 
            onPress={() => router.push('/(driver)/profile')}
            className="flex-row items-center justify-between bg-white rounded-2xl p-4 border border-surface-border shadow-sm"
          >
            <View className="flex-row items-center flex-1">
              <View className="h-10 w-10 rounded-full bg-success-50 items-center justify-center mr-3">
                <Ionicons name="checkmark-circle" size={24} color="#10B981" />
              </View>
              <View>
                <Text className="text-sm font-bold text-charcoal">ანგარიში დამოწმებულია</Text>
                <Text className="text-xs text-charcoal-lighter mt-0.5">საბუთები წესრიგშია</Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#94A3B8" />
          </Pressable>
        </View>

        <View className="h-8" />
      </ScrollView>
    </View>
  );
}
