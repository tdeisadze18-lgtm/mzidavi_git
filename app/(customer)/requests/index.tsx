import { useState, useMemo } from 'react';
import { View, Text, ScrollView, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAuthStore } from '@/store/authStore';
import { useRequestStore } from '@/store/requestStore';
import { RequestCard } from '@/components/ui/RequestCard';
import { EmptyState } from '@/components/ui/EmptyState';

const TABS: { key: 'active' | 'history'; label: string }[] = [
  { key: 'active', label: 'აქტიური' },
  { key: 'history', label: 'ისტორია' },
];

export default function CustomerRequestsScreen() {
  const insets = useSafeAreaInsets();
  const user = useAuthStore((s) => s.user);
  const getCustomerRequests = useRequestStore((s) => s.getCustomerRequests);

  const [activeTab, setActiveTab] = useState<'active' | 'history'>('active');

  const requests = useRequestStore((s) => s.requests);
  const myRequests = useMemo(() => requests.filter(r => r.customerId === (user?.id || 'c1')), [requests, user?.id]);

  const filteredRequests = myRequests.filter((req) => {
    if (activeTab === 'active') {
      return req.status !== 'completed' && req.status !== 'cancelled';
    } else {
      return req.status === 'completed' || req.status === 'cancelled';
    }
  });

  return (
    <View className="flex-1 bg-surface-secondary">
      <View
        className="bg-white px-6 pb-4 border-b border-surface-border shadow-sm z-10"
        style={{ paddingTop: insets.top + 16 }}
      >
        <View className="flex-row items-center mb-4">
          <Pressable
            onPress={() => router.back()}
            className="mr-3 h-10 w-10 items-center justify-center rounded-full bg-surface-tertiary active:bg-surface-border"
          >
            <Ionicons name="arrow-back" size={22} color="#1E293B" />
          </Pressable>
          <Text className="text-2xl font-bold text-charcoal">ჩემი შეკვეთები</Text>
        </View>

        <View className="flex-row p-1 bg-surface-secondary rounded-2xl border border-surface-border">
          {TABS.map((tab) => (
            <Pressable
              key={tab.key}
              onPress={() => setActiveTab(tab.key)}
              className={`flex-1 items-center justify-center rounded-xl py-2.5 ${
                activeTab === tab.key ? 'bg-white shadow-sm border border-surface-border' : ''
              }`}
            >
              <Text
                className={`text-sm font-bold ${
                  activeTab === tab.key ? 'text-charcoal' : 'text-charcoal-lighter'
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
        {filteredRequests.length > 0 ? (
          filteredRequests.map((request) => (
            <View key={request.id} className="mb-4">
               <RequestCard 
                 request={request} 
                 variant="customer" 
                 onPress={() => router.push(`/(customer)/requests/${request.id}`)}
               />
            </View>
          ))
        ) : (
          <View className="mt-8">
            <EmptyState
              icon={activeTab === 'active' ? "cube-outline" : "time-outline"}
              title={activeTab === 'active' ? "აქტიური შეკვეთები არ გაქვთ" : "ისტორია ცარიელია"}
              subtitle={
                activeTab === 'active'
                  ? 'ახალი შეკვეთის შესაქმნელად გამოიყენეთ "შექმნა" ღილაკი'
                  : 'დასრულებული ან გაუქმებული შეკვეთები გამოჩნდება აქ'
              }
            />
            {activeTab === 'active' && (
              <Pressable 
                onPress={() => router.push('/(customer)/create')}
                className="mt-6 flex-row justify-center items-center bg-brand-900 rounded-2xl py-4 active:bg-brand-800"
              >
                 <Ionicons name="add" size={20} color="#FFFFFF" className="mr-2" />
                 <Text className="text-white font-bold text-base">შეკვეთის შექმნა</Text>
              </Pressable>
            )}
          </View>
        )}
      </ScrollView>
    </View>
  );
}
