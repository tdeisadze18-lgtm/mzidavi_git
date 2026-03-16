import { useState, useMemo } from 'react';
import { View, Text, ScrollView, Pressable, Modal, TouchableWithoutFeedback } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRequestStore } from '@/store/requestStore';
import { EmptyState } from '@/components/ui/EmptyState';
import { router } from 'expo-router';
import { CargoTypeLabels, type TransportRequest } from '@/types/request';
import { useAuthStore } from '@/store/authStore';

// Mock filter categories
const FILTER_CITIES = ['ყველა', 'თბილისი', 'ბათუმი', 'ქუთაისი', 'რუსთავი'];
const FILTER_CATEGORIES = ['ყველა', 'ავეჯი', 'ტექნიკა', 'სამშენებლო'];

export default function DriverAvailableScreen() {
  const insets = useSafeAreaInsets();
  const user = useAuthStore((s) => s.user);
  const requests = useRequestStore((s) => s.requests);
  const availableRequests = useMemo(() => 
    requests.filter((r) => r.status === 'published' || r.status === 'pending_driver'),
    [requests]
  );
  const updateStatus = useRequestStore((s) => s.updateStatus);

  // Filter State
  const [filterVisible, setFilterVisible] = useState(false);
  const [selectedCity, setSelectedCity] = useState('ყველა');
  const [selectedCategory, setSelectedCategory] = useState('ყველა');

  // Simple filter logic for mock
  const filteredRequests = availableRequests.filter((req) => {
    let match = true;
    if (selectedCity !== 'ყველა' && req.fromCity !== selectedCity) match = false;
    // We mock category filtering loosely by keyword in this demo to avoid strict enum mapping
    if (selectedCategory === 'ავეჯი' && req.cargoType !== 'furniture') match = false;
    if (selectedCategory === 'ტექნიკა' && req.cargoType !== 'electronics') match = false;
    if (selectedCategory === 'სამშენებლო' && req.cargoType !== 'construction') match = false;
    return match;
  });

  const handleAcceptJob = (id: string) => {
    updateStatus(id, 'accepted', user?.id || 'd1', user?.name || 'დავით კაპანაძე');
    router.replace(`/(driver)/jobs/${id}`);
  };

  const renderFilterModal = () => (
    <Modal
      visible={filterVisible}
      animationType="slide"
      transparent={true}
      onRequestClose={() => setFilterVisible(false)}
    >
      <TouchableWithoutFeedback onPress={() => setFilterVisible(false)}>
        <View className="flex-1 bg-charcoal/40 justify-end">
          <TouchableWithoutFeedback onPress={(e) => e.stopPropagation()}>
            <View 
              className="bg-white rounded-t-3xl pt-2 pb-8 px-6"
              style={{ paddingBottom: Math.max(insets.bottom, 24) }}
            >
              <View className="items-center mb-6">
                 <View className="w-12 h-1.5 bg-surface-border rounded-full" />
              </View>

              <View className="flex-row items-center justify-between mb-6">
                <Text className="text-xl font-bold text-charcoal">ფილტრაცია</Text>
                <Pressable onPress={() => {
                  setSelectedCity('ყველა');
                  setSelectedCategory('ყველა');
                }}>
                  <Text className="text-sm font-bold text-brand-900">გასუფთავება</Text>
                </Pressable>
              </View>

              <Text className="font-bold text-charcoal mb-3">წამოღების ქალაქი</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-6">
                <View className="flex-row items-center">
                  {FILTER_CITIES.map(city => (
                    <Pressable
                      key={city}
                      onPress={() => setSelectedCity(city)}
                      className={`mr-2 px-4 py-2.5 rounded-full border ${
                        selectedCity === city 
                          ? 'bg-brand-900 border-brand-900' 
                          : 'bg-white border-surface-border'
                      }`}
                    >
                      <Text className={selectedCity === city ? 'font-medium text-white' : 'text-charcoal'}>{city}</Text>
                    </Pressable>
                  ))}
                </View>
              </ScrollView>

              <Text className="font-bold text-charcoal mb-3">კატეგორია</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-8">
                <View className="flex-row items-center">
                  {FILTER_CATEGORIES.map(cat => (
                    <Pressable
                      key={cat}
                      onPress={() => setSelectedCategory(cat)}
                      className={`mr-2 px-4 py-2.5 rounded-full border ${
                        selectedCategory === cat 
                          ? 'bg-brand-900 border-brand-900' 
                          : 'bg-white border-surface-border'
                      }`}
                    >
                      <Text className={selectedCategory === cat ? 'font-medium text-white' : 'text-charcoal'}>{cat}</Text>
                    </Pressable>
                  ))}
                </View>
              </ScrollView>

              <Pressable
                onPress={() => setFilterVisible(false)}
                className="w-full bg-success py-4 rounded-2xl items-center justify-center active:bg-emerald-600 shadow-sm shadow-success/20"
              >
                <Text className="text-white font-bold text-base">შედეგების ნახვა</Text>
              </Pressable>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );

  return (
    <View className="flex-1 bg-surface-secondary">
      {/* Header */}
      <View
        className="bg-brand-900 px-6 pb-6 pt-6 z-10"
        style={{ paddingTop: insets.top + 8 }}
      >
        <View className="flex-row items-center justify-between mb-6">
          <Pressable onPress={() => router.back()} className="w-10 h-10 items-center justify-center rounded-full bg-white/10 active:bg-white/20">
            <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
          </Pressable>
          <Text className="text-xl font-bold text-white">დაფა</Text>
          <View className="w-10" />
        </View>

        <Pressable 
          onPress={() => setFilterVisible(true)}
          className="flex-row items-center justify-between bg-white rounded-2xl p-4 shadow-sm"
        >
          <View className="flex-row items-center flex-1">
            <Ionicons name="options" size={20} color="#0F2B5B" />
            <Text className="ml-3 text-base font-bold text-charcoal">გაფილტრე შეკვეთები</Text>
          </View>
          {(selectedCity !== 'ყველა' || selectedCategory !== 'ყველა') && (
            <View className="h-2 w-2 rounded-full bg-danger absolute right-4 top-4" />
          )}
          <Ionicons name="chevron-down" size={20} color="#94A3B8" />
        </Pressable>
      </View>

      {/* List */}
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ padding: 16, paddingBottom: Math.max(insets.bottom, 32) }}
        showsVerticalScrollIndicator={false}
      >
        <View className="flex-row items-center justify-between mb-4 px-2">
          <Text className="text-sm font-bold text-charcoal-lighter uppercase tracking-widest">
            {filteredRequests.length} ხელმისაწვდომი
          </Text>
        </View>

        {filteredRequests.length > 0 ? (
          filteredRequests.map((request) => (
            <Pressable
              key={request.id}
              onPress={() => router.push(`/(driver)/jobs/${request.id}`)}
              className="bg-white rounded-3xl border border-surface-border p-5 mb-4 shadow-sm active:scale-[0.99]"
            >
              {/* Card Header (Category & Time) */}
              <View className="flex-row items-center justify-between mb-4">
                 <View className="flex-row items-center bg-brand-50 px-3 py-1.5 rounded-lg border border-brand-100">
                   <Ionicons name="cube" size={14} color="#0F2B5B" />
                   <Text className="ml-1.5 text-xs font-bold text-brand-900">{CargoTypeLabels[request.cargoType]}</Text>
                 </View>
                 <Text className="text-xs font-bold text-charcoal-light">
                   {request.preferredDate} {request.preferredTime ? `/ ${request.preferredTime}` : ''}
                 </Text>
              </View>

              {/* Locations Route */}
              <View className="mb-4 bg-surface-secondary rounded-2xl p-3 px-4">
                  <View className="flex-row items-center mb-2">
                    <View className="h-2.5 w-2.5 rounded-full bg-accent mr-3" />
                    <Text className="text-sm font-bold text-charcoal" numberOfLines={1}>
                       {request.fromCity}, {request.fromAddress}
                    </Text>
                  </View>
                  <View className="ml-1 h-3 border-l-2 border-dashed border-surface-border my-0.5" />
                  <View className="flex-row items-center mt-2">
                    <View className="h-2.5 w-2.5 rounded-full bg-success mr-3" />
                    <Text className="text-sm font-bold text-charcoal" numberOfLines={1}>
                       {request.toCity}, {request.toAddress}
                    </Text>
                  </View>
              </View>

              {/* Middle Section (Description) */}
              <Text className="text-sm leading-5 text-charcoal mb-5 pb-4 border-b border-surface-border" numberOfLines={2}>
                 {request.cargoDescription || 'ტვირთის აღწერა არ არის'}
              </Text>

              {/* Bottom (Price & Accept Action) */}
              <View className="flex-row justify-between items-center">
                 <View>
                    <Text className="text-xs text-charcoal-lighter mb-0.5">ანაზღაურება</Text>
                    <Text className="text-2xl font-bold text-success">{request.price} ₾</Text>
                 </View>
                 <Pressable
                   onPress={(e) => {
                     e.stopPropagation();
                     handleAcceptJob(request.id);
                   }}
                   className="flex-row items-center bg-brand-900 rounded-2xl px-6 py-3.5 shadow-md shadow-brand-900/20 active:bg-brand-800"
                 >
                    <Text className="text-white font-bold text-sm">მიღება</Text>
                    <Ionicons name="flash" size={14} color="#FBBF24" className="ml-1" style={{ marginLeft: 6 }} />
                 </Pressable>
              </View>
            </Pressable>
          ))
        ) : (
          <View className="mt-10">
            <EmptyState
              icon="search"
              title="ამ მონაცემებით შეკვეთა არ მოიძებნა"
              subtitle="სცადეთ შეცვალოთ ფილტრის პარამეტრები ან გადახედეთ მოგვიანებით"
            />
          </View>
        )}
      </ScrollView>

      {renderFilterModal()}
    </View>
  );
}
