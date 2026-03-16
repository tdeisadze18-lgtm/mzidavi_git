import { View, Text, ScrollView, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useState, useMemo } from 'react';
import { router } from 'expo-router';
import { useRequestStore } from '@/store/requestStore';
import { useAuthStore } from '@/store/authStore';
import { RequestCard } from '@/components/ui/RequestCard';
import { EmptyState } from '@/components/ui/EmptyState';

const TABS: { key: 'active' | 'completed'; label: string }[] = [
  { key: 'active', label: 'აქტიური' },
  { key: 'completed', label: 'დასრულებული' },
];

export default function DriverJobsScreen() {
  const insets = useSafeAreaInsets();
  const user = useAuthStore((s) => s.user);
  const requests = useRequestStore((s) => s.requests);
  const driverJobs = useMemo(() => requests.filter(r => r.driverId === (user?.id || 'd1')), [requests, user?.id]);
  const [activeTab, setActiveTab] = useState<'active' | 'completed'>('active');

  const filteredJobs =
    activeTab === 'active'
      ? driverJobs.filter((r) => r.status !== 'completed' && r.status !== 'cancelled')
      : driverJobs.filter((r) => r.status === 'completed');

  return (
    <View className="flex-1 bg-surface-secondary">
      <View
        className="border-b border-surface-border bg-white px-6 pb-4"
        style={{ paddingTop: insets.top + 16 }}
      >
        <View className="flex-row items-center mb-4">
          <Pressable
            onPress={() => router.back()}
            className="mr-3 h-10 w-10 items-center justify-center rounded-full bg-surface-tertiary active:bg-surface-border"
          >
            <Ionicons name="arrow-back" size={22} color="#1E293B" />
          </Pressable>
          <Text className="text-2xl font-bold text-charcoal">ჩემი სამუშაოები</Text>
        </View>

        <View className="flex-row">
          {TABS.map((tab) => (
            <Pressable
              key={tab.key}
              onPress={() => setActiveTab(tab.key)}
              className={`mr-2 rounded-full px-5 py-2 ${
                activeTab === tab.key ? 'bg-brand-900' : 'bg-surface-tertiary'
              }`}
            >
              <Text
                className={`text-sm font-medium ${
                  activeTab === tab.key ? 'text-white' : 'text-charcoal-light'
                }`}
              >
                {tab.label}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>

      <ScrollView
        className="flex-1"
        contentContainerStyle={{ padding: 16, paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
      >
        {filteredJobs.length > 0 ? (
          filteredJobs.map((job) => (
            <RequestCard 
              key={job.id} 
              request={job} 
              variant="driver" 
              onPress={() => router.push(`/(driver)/jobs/${job.id}`)}
            />
          ))
        ) : (
          <EmptyState
            icon="briefcase-outline"
            title="სამუშაო არ არის"
            subtitle={
              activeTab === 'active'
                ? 'მიიღეთ შეკვეთები გამოცხადებული შეკვეთების გვერდიდან (ძიება)'
                : 'დასრულებული სამუშაოები აქ გამოჩნდება'
            }
          />
        )}
      </ScrollView>
    </View>
  );
}
