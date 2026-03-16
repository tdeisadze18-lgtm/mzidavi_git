import { View, Text, ScrollView, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAuthStore } from '@/store/authStore';
import { useRequestStore } from '@/store/requestStore';
import { RequestCard } from '@/components/ui/RequestCard';

const SERVICE_CATEGORIES = [
  { id: '1', title: 'ავეჯი', fullTitle: 'ავეჯის გადაზიდვა', icon: 'bed-outline' as const, color: '#3B82F6', bg: 'bg-blue-50' },
  { id: '2', title: 'ბინა', fullTitle: 'ბინის გადასვლა', icon: 'home-outline' as const, color: '#10B981', bg: 'bg-emerald-50' },
  { id: '3', title: 'მცირე', fullTitle: 'მცირე ტვირთი', icon: 'cube-outline' as const, color: '#F59E0B', bg: 'bg-amber-50' },
  { id: '4', title: 'დიდი', fullTitle: 'დიდი ტვირთი', icon: 'bus-outline' as const, color: '#0F2B5B', bg: 'bg-indigo-50' },
  { id: '5', title: 'რემონტი', fullTitle: 'სამშენებლო მასალები', icon: 'construct-outline' as const, color: '#8B5CF6', bg: 'bg-purple-50' },
  { id: '6', title: 'ევაკუატორი', fullTitle: 'ევაკუატორი', icon: 'car-outline' as const, color: '#EF4444', bg: 'bg-red-50' },
  { id: '7', title: 'ტექნიკა', fullTitle: 'ტექნიკის გადატანა', icon: 'tv-outline' as const, color: '#EC4899', bg: 'bg-pink-50' },
  { id: '8', title: 'მაღაზია', fullTitle: 'მაღაზიიდან წამოღება', icon: 'cart-outline' as const, color: '#14B8A6', bg: 'bg-teal-50' },
];

const SAVED_ADDRESSES = [
  { id: 'home', label: 'სახლი', address: 'ვაჟა-ფშაველას 12', icon: 'home' as const },
  { id: 'office', label: 'ოფისი', address: 'ჭავჭავაძის 45', icon: 'briefcase' as const },
];

export default function CustomerHomeScreen() {
  const insets = useSafeAreaInsets();
  const user = useAuthStore((s) => s.user);
  const requests = useRequestStore((s) => s.requests);

  const myActiveRequests = requests.filter(
    (r) => r.customerId === 'c1' && r.status !== 'completed' && r.status !== 'cancelled'
  );

  const getFirstName = () => {
    return user?.name?.split(' ')[0] || 'გიორგი';
  };

  return (
    <View className="flex-1 bg-surface-secondary">
      {/* Premium Navy Header */}
      <View
        className="bg-brand-900 px-6 pb-20 pt-6 rounded-b-[40px] z-0"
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
              <View className="mr-3 h-12 w-12 flex-row items-center justify-center rounded-full bg-white/10 border border-white/20">
                <Text className="text-xl font-bold text-white">{getFirstName().charAt(0)}</Text>
              </View>
              <View>
                <Text className="text-xs font-semibold uppercase tracking-wider text-brand-200">მოგესალმებით</Text>
                <Text className="text-xl font-bold text-white">{getFirstName()}</Text>
              </View>
            </View>
          </View>
          <Pressable 
            onPress={() => router.push('/(customer)/notifications')}
            className="h-10 w-10 items-center justify-center rounded-full bg-white/10 relative"
          >
            <View className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-danger border border-brand-900 z-10" />
            <Ionicons name="notifications-outline" size={22} color="#FFFFFF" />
          </Pressable>
        </View>
      </View>

      <ScrollView
        className="flex-1 z-10"
        showsVerticalScrollIndicator={false}
      >
        {/* Main CTA Layered over Header */}
        <View className="-mt-12 px-6 mb-8">
           <Pressable 
             onPress={() => router.push('/(customer)/create')}
             className="bg-white rounded-[24px] p-6 shadow-xl shadow-brand-900/10 border border-surface-border active:scale-95 transition-transform"
           >
             <View className="flex-row items-center justify-between mb-2">
               <View className="h-12 w-12 rounded-full bg-accent-50 items-center justify-center">
                 <Ionicons name="cube" size={24} color="#3B82F6" />
               </View>
               <View className="h-10 w-10 rounded-full bg-brand-50 items-center justify-center">
                 <Ionicons name="arrow-forward" size={20} color="#0F2B5B" />
               </View>
             </View>
             <Text className="text-2xl font-bold text-charcoal mt-2">შეკვეთის შექმნა</Text>
             <Text className="text-sm text-charcoal-lighter mt-1">დაიწყეთ ახალი გადაზიდვა ახლავე</Text>
           </Pressable>
        </View>

        {/* Categories Section */}
        <View className="mb-8">
          <View className="px-6 mb-4 flex-row items-center justify-between">
            <Text className="text-lg font-bold text-charcoal">რისი გაგზავნა გსურთ?</Text>
            <Pressable onPress={() => router.push('/(customer)/create')}>
               <Text className="text-sm font-bold text-brand-900">ყველა</Text>
            </Pressable>
          </View>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 20 }}
          >
            <View className="flex-row flex-wrap w-[320px] h-[200px] content-start">
              {SERVICE_CATEGORIES.map((category) => (
                <Pressable
                  key={category.id}
                  onPress={() => router.push('/(customer)/create')}
                  className="w-[70px] mr-2 mb-4 items-center"
                >
                  <View className={`h-16 w-16 items-center justify-center rounded-2xl ${category.bg} mb-2`}>
                    <Ionicons name={category.icon} size={28} color={category.color} />
                  </View>
                  <Text className="text-[10px] text-center font-bold text-charcoal-light leading-tight">
                    {category.fullTitle}
                  </Text>
                </Pressable>
              ))}
            </View>
          </ScrollView>
        </View>

        {/* Active Order Highlight */}
        {myActiveRequests.length > 0 && (
          <View className="px-6 mb-8">
            <View className="flex-row items-center justify-between mb-4">
              <Text className="text-lg font-bold text-charcoal">აქტიური შეკვეთა</Text>
            </View>
            <RequestCard 
              request={myActiveRequests[0]} 
              variant="customer" 
              onPress={() => router.push(`/(customer)/requests/${myActiveRequests[0].id}`)}
            />
          </View>
        )}

        {/* Saved Addresses Summary */}
        <View className="px-6 mb-8">
          <View className="flex-row items-center justify-between mb-4">
            <Text className="text-lg font-bold text-charcoal">შენახული მისამართები</Text>
            <Pressable onPress={() => router.push('/(customer)/profile/saved-addresses')}>
               <Ionicons name="settings-outline" size={20} color="#94A3B8" />
            </Pressable>
          </View>
          <View className="flex-row space-x-3">
            {SAVED_ADDRESSES.map((addr) => (
              <Pressable 
                key={addr.id}
                onPress={() => router.push('/(customer)/create')}
                className="flex-1 flex-row items-center bg-white border border-surface-border rounded-2xl p-4 mr-3"
              >
                <View className="h-10 w-10 bg-brand-50 rounded-full items-center justify-center mr-3">
                  <Ionicons name={addr.icon} size={20} color="#0F2B5B" />
                </View>
                <View className="flex-1">
                  <Text className="text-sm font-bold text-charcoal">{addr.label}</Text>
                  <Text className="text-xs text-charcoal-lighter mt-0.5" numberOfLines={1}>
                    {addr.address}
                  </Text>
                </View>
              </Pressable>
            ))}
          </View>
        </View>

        {/* Support Section */}
        <View className="px-6 mb-12">
          <Pressable 
            onPress={() => router.push('/(customer)/profile/support')}
            className="flex-row items-center justify-between bg-brand-900 rounded-2xl p-5 shadow-lg shadow-brand-900/10"
          >
            <View className="flex-row items-center flex-1">
              <View className="h-12 w-12 rounded-full bg-white/20 items-center justify-center mr-4">
                <Ionicons name="headset" size={24} color="#FFFFFF" />
              </View>
              <View>
                <Text className="text-base font-bold text-white">გჭირდებათ დახმარება?</Text>
                <Text className="text-sm text-brand-200 mt-1">დაუკავშირდით ოპერატორს</Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#FFFFFF" opacity={0.5} />
          </Pressable>
        </View>

        <View className="h-4" />
      </ScrollView>
    </View>
  );
}
