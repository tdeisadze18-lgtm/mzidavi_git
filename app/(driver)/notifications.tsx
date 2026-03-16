import { View, Text, ScrollView, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

// Mock Notifications Data for Driver
const DRIVER_NOTIFICATIONS = [
  {
    id: 'n1',
    type: 'job',
    title: 'ახალი შეკვეთა თქვენს რეგიონში!',
    message: 'ბათუმში დაემატა ახალი სამშენებლო მასალების გადაზიდვის შეკვეთა. (250 ₾)',
    time: '2 წუთის წინ',
    read: false,
    icon: 'briefcase',
    color: 'text-brand-900',
    bg: 'bg-brand-50',
  },
  {
    id: 'n2',
    type: 'payment',
    title: 'ჩარიცხვა განხორციელდა',
    message: 'თქვენს ბალანსზე აისახა შეკვეთა #MZ-412 - ანაზღაურება: 180 ₾.',
    time: '1 საათის წინ',
    read: true,
    icon: 'wallet',
    color: 'text-success-dark',
    bg: 'bg-success-50',
  },
  {
    id: 'n3',
    type: 'verification',
    title: 'ანგარიში დამოწმებულია',
    message: 'გილოცავთ! თქვენი მართვის მოწმობა და ავტომობილის საბუთები წარმატებით დამოწმდა.',
    time: 'გუშინ, 18:00',
    read: true,
    icon: 'shield-checkmark',
    color: 'text-success-dark',
    bg: 'bg-success-50',
  },
  {
    id: 'n4',
    type: 'system',
    title: 'აპლიკაციის განახლება',
    message: 'მზიდავი-ს ახალი ვერსია ხელმისაწვდომია. გთხოვთ განაახლოთ აპლიკაცია უკეთესი გამოცდილებისთვის.',
    time: '12 მარტი',
    read: true,
    icon: 'phone-portrait',
    color: 'text-charcoal',
    bg: 'bg-surface-tertiary',
  },
];

export default function DriverNotificationsScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View className="flex-1 bg-surface-secondary">
      {/* Header */}
      <View
        className="flex-row items-center border-b border-surface-border bg-white px-4 pb-4 z-10"
        style={{ paddingTop: insets.top + 8 }}
      >
        <Pressable
          onPress={() => router.back()}
          className="mr-3 h-10 w-10 items-center justify-center rounded-full bg-surface-tertiary active:bg-surface-border"
        >
          <Ionicons name="arrow-back" size={22} color="#1E293B" />
        </Pressable>
        <Text className="text-lg font-bold text-charcoal flex-1">შეტყობინებები</Text>
      </View>

      <ScrollView className="flex-1 pt-4 px-4 pb-8" showsVerticalScrollIndicator={false}>
         {DRIVER_NOTIFICATIONS.map((notif) => (
            <Pressable 
              key={notif.id}
              className={`mb-3 rounded-2xl p-4 flex-row items-start ${notif.read ? 'bg-white border border-surface-border' : 'bg-white border border-brand-200 shadow-sm'}`}
            >
               <View className={`w-12 h-12 rounded-full items-center justify-center mr-4 ${notif.bg}`}>
                  <Ionicons name={notif.icon as any} size={24} className={notif.color} color={notif.bg === 'bg-success-50' ? '#059669' : notif.bg === 'bg-brand-50' ? '#0F2B5B' : '#475569'} />
               </View>
               <View className="flex-1">
                  <View className="flex-row items-center justify-between mb-1">
                     <Text className={`text-base font-bold ${notif.read ? 'text-charcoal' : 'text-brand-900'}`} numberOfLines={1}>{notif.title}</Text>
                     <Text className="text-[10px] font-bold text-charcoal-lighter uppercase">{notif.time}</Text>
                  </View>
                  <Text className={`text-sm leading-5 ${notif.read ? 'text-charcoal-light' : 'text-charcoal'}`}>
                     {notif.message}
                  </Text>
               </View>
            </Pressable>
         ))}
      </ScrollView>
    </View>
  );
}
