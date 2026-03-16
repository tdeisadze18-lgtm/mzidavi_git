import { View, Text, ScrollView, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

// Mock Notifications Data
const CUSTOMER_NOTIFICATIONS = [
  {
    id: 'n1',
    type: 'status',
    title: 'მძღოლმა მიიღო შეკვეთა',
    message: 'თქვენი შეკვეთა #MZ-892 მიღებულია. მძღოლი მალე დაგიკავშირდებათ.',
    time: '2 წუთის წინ',
    read: false,
    icon: 'checkmark-circle',
    color: 'text-success-dark',
    bg: 'bg-success-50',
  },
  {
    id: 'n2',
    type: 'status',
    title: 'ტვირთი გზაშია',
    message: 'მძღოლი გამოვიდა წამოღების მისამართიდან.',
    time: 'უშუალოდ ახლა',
    read: false,
    icon: 'bus',
    color: 'text-accent-dark',
    bg: 'bg-accent-50',
  },
  {
    id: 'n3',
    type: 'promo',
    title: 'ფასდაკლება გადაზიდვაზე!',
    message: 'გამოიყენეთ პრომო კოდი MZ10 და მიიღეთ 10% ფასდაკლება.',
    time: 'გუშინ, 14:30',
    read: true,
    icon: 'gift',
    color: 'text-brand-900',
    bg: 'bg-brand-50',
  },
  {
    id: 'n4',
    type: 'support',
    title: 'მხარდაჭერის პასუხი',
    message: 'თქვენი მოთხოვნა განხილულია. იხილეთ დეტალები შეკვეთის გვერდზე.',
    time: '14 მარტი, 10:00',
    read: true,
    icon: 'headset',
    color: 'text-charcoal',
    bg: 'bg-surface-tertiary',
  },
];

export default function CustomerNotificationsScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View className="flex-1 bg-surface-secondary">
      {/* Header */}
      <View
        className="bg-white px-4 pb-4 border-b border-surface-border"
        style={{ paddingTop: insets.top + 8 }}
      >
        <View className="flex-row items-center">
          <Pressable
            onPress={() => router.back()}
            className="mr-3 h-10 w-10 items-center justify-center rounded-full bg-surface-tertiary active:bg-surface-border"
          >
            <Ionicons name="arrow-back" size={22} color="#1E293B" />
          </Pressable>
          <Text className="text-xl font-bold text-charcoal">შეტყობინებები</Text>
        </View>
      </View>

      <ScrollView className="flex-1 pt-4 px-4 pb-8" showsVerticalScrollIndicator={false}>
         {CUSTOMER_NOTIFICATIONS.map((notif) => (
            <Pressable 
              key={notif.id}
              className={`mb-3 rounded-2xl p-4 flex-row items-start ${notif.read ? 'bg-white border border-surface-border' : 'bg-brand-50 border border-brand-100 shadow-sm'}`}
            >
               <View className={`w-12 h-12 rounded-full items-center justify-center mr-4 ${notif.bg}`}>
                  <Ionicons name={notif.icon as any} size={24} className={notif.color} color={notif.bg === 'bg-success-50' ? '#059669' : notif.bg === 'bg-accent-50' ? '#0284C7' : notif.bg === 'bg-brand-50' ? '#0F2B5B' : '#475569'} />
               </View>
               <View className="flex-1">
                  <View className="flex-row items-center justify-between mb-1">
                     <Text className={`text-base font-bold ${notif.read ? 'text-charcoal' : 'text-brand-900'}`}>{notif.title}</Text>
                     <Text className="text-xs text-charcoal-lighter">{notif.time}</Text>
                  </View>
                  <Text className={`text-sm leading-5 ${notif.read ? 'text-charcoal-light' : 'text-charcoal'}`}>
                     {notif.message}
                  </Text>
               </View>
               {!notif.read && (
                  <View className="w-2 h-2 rounded-full bg-brand-900 absolute top-5 right-4" />
               )}
            </Pressable>
         ))}
      </ScrollView>
    </View>
  );
}
