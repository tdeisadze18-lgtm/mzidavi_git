import { View, Text, ScrollView, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useMemo } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useRequestStore } from '@/store/requestStore';
import { useAuthStore } from '@/store/authStore';
import { CargoTypeLabels } from '@/types/request';

// Dummy static fee percentage
const PLATFORM_FEE_PERCENT = 10;

export default function DriverEarningsScreen() {
  const insets = useSafeAreaInsets();
  const user = useAuthStore((s) => s.user);
  
  const requests = useRequestStore((s) => s.requests);
  const driverJobs = useMemo(() => requests.filter(r => r.driverId === (user?.id || 'd1')), [requests, user?.id]);
  const completedJobs = useMemo(() => driverJobs.filter((j) => j.status === 'completed'), [driverJobs]);

  // Basic mock calculations based on actual completed jobs
  const totalEarnings = completedJobs.reduce((sum, j) => sum + j.price, 0);
  const totalJobsCount = completedJobs.length;
  const averagePayout = totalJobsCount > 0 ? Math.round(totalEarnings / totalJobsCount) : 0;
  
  // Mocking ranges for UI demonstration
  const todayEarnings = totalEarnings > 0 ? Math.round(totalEarnings * 0.25) : 0;
  const weekEarnings = totalEarnings > 0 ? Math.round(totalEarnings * 0.45) : 0;
  const monthEarnings = totalEarnings > 0 ? Math.round(totalEarnings * 0.8) : 0;

  return (
    <View className="flex-1 bg-surface-secondary">
      {/* Header */}
      <View
        className="bg-brand-900 px-6 pb-24 pt-6 rounded-b-[40px] z-10"
        style={{ paddingTop: insets.top + 8 }}
      >
        <View className="flex-row items-center mb-8">
          <Pressable 
            onPress={() => router.back()}
            className="w-10 h-10 items-center justify-center rounded-full bg-white/10 active:bg-white/20 mr-4"
          >
            <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
          </Pressable>
          <Text className="text-xl font-bold text-white">ანგარიში და ფინანსები</Text>
        </View>

        <View className="items-center">
           <Text className="text-brand-200 text-sm font-medium mb-1 uppercase tracking-wider">მიმდინარე თვის შემოსავალი</Text>
           <Text className="text-white text-5xl font-bold tracking-tight">{monthEarnings} ₾</Text>
        </View>
      </View>

      <ScrollView 
        className="flex-1 z-20"
        showsVerticalScrollIndicator={false}
      >
        {/* Earnings Grid Layered Over Header */}
        <View className="-mt-12 px-4 mb-6">
           <View className="flex-row flex-wrap gap-3">
              <View className="flex-1 min-w-[45%] bg-white rounded-3xl p-5 shadow-lg shadow-brand-900/10 border border-surface-border">
                 <View className="flex-row items-center mb-2">
                    <Ionicons name="today" size={16} color="#059669" />
                    <Text className="text-xs text-charcoal-lighter ml-1.5 font-bold uppercase">დღეს</Text>
                 </View>
                 <Text className="text-2xl font-bold text-charcoal">{todayEarnings} ₾</Text>
              </View>
              <View className="flex-1 min-w-[45%] bg-white rounded-3xl p-5 shadow-lg shadow-brand-900/10 border border-surface-border">
                 <View className="flex-row items-center mb-2">
                    <Ionicons name="calendar" size={16} color="#3B82F6" />
                    <Text className="text-xs text-charcoal-lighter ml-1.5 font-bold uppercase">ამ კვირაში</Text>
                 </View>
                 <Text className="text-2xl font-bold text-charcoal">{weekEarnings} ₾</Text>
              </View>
              <View className="flex-1 min-w-[45%] bg-white rounded-3xl p-5 shadow-lg shadow-brand-900/10 border border-surface-border">
                 <View className="flex-row items-center mb-2">
                    <Ionicons name="podium" size={16} color="#6366F1" />
                    <Text className="text-xs text-charcoal-lighter ml-1.5 font-bold uppercase">მთლიანი</Text>
                 </View>
                 <Text className="text-2xl font-bold text-charcoal">{totalEarnings} ₾</Text>
              </View>
              <View className="flex-1 min-w-[45%] bg-brand-50 rounded-3xl p-5 shadow-sm border border-brand-100">
                 <View className="flex-row items-center mb-2">
                    <Ionicons name="analytics" size={16} color="#0F2B5B" />
                    <Text className="text-xs font-bold text-brand-900 ml-1.5 uppercase">საშუალო ჩარიცხვა</Text>
                 </View>
                 <Text className="text-2xl font-bold text-brand-900">{averagePayout} ₾</Text>
              </View>
           </View>
        </View>

        {/* Stats Row */}
        <View className="px-4 mb-8">
           <View className="bg-white rounded-2xl p-5 border border-surface-border flex-row items-center justify-between">
              <View className="flex-row items-center">
                 <View className="h-12 w-12 bg-success-50 rounded-full items-center justify-center mr-4">
                    <Ionicons name="checkmark-done" size={24} color="#10B981" />
                 </View>
                 <View>
                    <Text className="text-base font-bold text-charcoal">შესრულებული სამუშაო</Text>
                    <Text className="text-xs text-charcoal-lighter">ყველა წარმატებული შეკვეთა</Text>
                 </View>
              </View>
              <Text className="text-2xl font-bold text-charcoal">{totalJobsCount}</Text>
           </View>
        </View>

        {/* Recent Payouts List */}
        <View className="px-4 mb-10 pb-10">
           <View className="flex-row items-center justify-between mb-4 px-2">
              <Text className="text-lg font-bold text-charcoal">ბოლო ჩარიცხვები</Text>
              <Ionicons name="filter" size={20} color="#94A3B8" />
           </View>

           {completedJobs.length > 0 ? (
             completedJobs.map((job) => {
               const gross = job.price;
               const fee = Math.round((gross * PLATFORM_FEE_PERCENT) / 100);
               const net = gross - fee;
               
               return (
                 <Pressable 
                   key={job.id} 
                   onPress={() => router.push(`/(driver)/jobs/${job.id}`)}
                   className="bg-white rounded-3xl border border-surface-border p-5 mb-3 shadow-sm active:scale-[0.98]"
                 >
                    <View className="flex-row items-center justify-between mb-3 border-b border-surface-border pb-3">
                       <View className="flex-row items-center">
                          <View className="h-10 w-10 bg-surface-secondary border border-surface-border rounded-full items-center justify-center mr-3">
                             <Ionicons name="cube" size={18} color="#475569" />
                          </View>
                          <View>
                             <Text className="text-sm font-bold text-charcoal">{CargoTypeLabels[job.cargoType]}</Text>
                             <Text className="text-xs text-charcoal-lighter mt-0.5">{job.preferredDate}</Text>
                          </View>
                       </View>
                       <View className="items-end">
                          <Text className="text-base font-bold text-success">+{net} ₾</Text>
                          <View className="bg-success-50 px-2 py-0.5 rounded border border-success-100 mt-1">
                             <Text className="text-[10px] font-bold text-success-dark">დასრულებული</Text>
                          </View>
                       </View>
                    </View>
                    
                    <View className="flex-row justify-between px-1">
                       <View>
                          <Text className="textxs text-charcoal-lighter mb-0.5">მთლიანი თანხა</Text>
                          <Text className="text-sm font-medium text-charcoal">{gross} ₾</Text>
                       </View>
                       <View>
                          <Text className="text-xs text-charcoal-lighter mb-0.5">საკომისიო ({PLATFORM_FEE_PERCENT}%)</Text>
                          <Text className="text-sm font-medium text-danger">-{fee} ₾</Text>
                       </View>
                       <View className="items-end">
                          <Text className="text-xs font-bold text-brand-900 mb-0.5 uppercase">სუფთა</Text>
                          <Text className="text-sm font-bold text-brand-900">{net} ₾</Text>
                       </View>
                    </View>
                 </Pressable>
               );
             })
           ) : (
             <View className="bg-white rounded-2xl p-6 border border-surface-border items-center justify-center py-8 opacity-70">
                <View className="h-14 w-14 rounded-full bg-surface-tertiary items-center justify-center mb-3">
                  <Ionicons name="receipt-outline" size={28} color="#94A3B8" />
                </View>
                <Text className="text-base font-bold text-charcoal text-center mb-1">ტრანზაქციები არ არის</Text>
                <Text className="text-sm text-charcoal-lighter text-center">დასრულებული შეკვეთების ანაზღაურება აქ გამოჩნდება</Text>
             </View>
           )}
        </View>
      </ScrollView>
    </View>
  );
}
