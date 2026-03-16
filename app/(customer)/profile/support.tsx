import { View, Text, ScrollView, Pressable, TextInput } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

const SUPPORT_CATEGORIES = [
  { id: '1', title: 'შეკვეთასთან დაკავშირებული პრობლემა', icon: 'cube' },
  { id: '2', title: 'გადახდები და ანგარიშსწორება', icon: 'card' },
  { id: '3', title: 'მძღოლის ქცევა / რეპორტი', icon: 'warning' },
  { id: '4', title: 'აპლიკაციის ხარვეზი', icon: 'phone-portrait' },
];

const FAQ = [
  { q: 'როგორ გავაუქმო შეკვეთა?', a: 'გადადით "ჩემი შეკვეთები"-ს განყოფილებაში, დააჭირეთ დასაუქმებელ შეკვეთას და აირჩიეთ გაუქმების ღილაკი. გაუქმება უფასოა სანამ მძღოლი გზაში გამოვა.' },
  { q: 'როდის უნდა გადავიხადო თანხა?', a: 'თანხის გადახდა ხდება შეკვეთის დასრულებისთანავე, ტვირთის უსაფრთხოდ მიწოდების შემდეგ.' },
];

export default function CustomerSupportScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View className="flex-1 bg-surface-secondary">
      {/* Header */}
      <View
        className="flex-row items-center border-b border-surface-border bg-white px-4 pb-4 z-10 shadow-sm"
        style={{ paddingTop: insets.top + 8 }}
      >
        <Pressable
          onPress={() => router.back()}
          className="mr-3 h-10 w-10 items-center justify-center rounded-full bg-surface-tertiary active:bg-surface-border"
        >
          <Ionicons name="arrow-back" size={22} color="#1E293B" />
        </Pressable>
        <Text className="text-lg font-bold text-charcoal">დახმარების ცენტრი</Text>
      </View>

      <ScrollView className="flex-1 px-4 pt-6 pb-20" showsVerticalScrollIndicator={false}>
        <View className="mb-8 items-center bg-brand-50 rounded-3xl p-6 border border-brand-100">
           <View className="w-16 h-16 bg-white rounded-full items-center justify-center mb-3 shadow-sm border border-brand-100">
              <Ionicons name="headset" size={32} color="#0F2B5B" />
           </View>
           <Text className="text-xl font-bold text-brand-900 mb-2 text-center">როგორ შეგვიძლია დაგეხმაროთ?</Text>
           <Text className="text-sm text-brand-900/80 text-center">ჩვენი მხარდაჭერის გუნდი მზადაა უპასუხოს თქვენს კითხვებს 24/7</Text>
        </View>

        <Text className="text-lg font-bold text-charcoal mb-4 ml-1">პრობლემის დაფიქსირება</Text>
        <View className="bg-white rounded-2xl border border-surface-border shadow-sm mb-8 overflow-hidden">
           {SUPPORT_CATEGORIES.map((cat, index) => (
             <Pressable 
               key={cat.id} 
               className={`flex-row items-center px-5 py-4 active:bg-surface-tertiary ${index !== SUPPORT_CATEGORIES.length - 1 ? 'border-b border-surface-border' : ''}`}
             >
                <View className="w-10 h-10 bg-surface-secondary rounded-full flex items-center justify-center mr-4">
                   <Ionicons name={cat.icon as any} size={20} color="#475569" />
                </View>
                <Text className="flex-1 text-base font-medium text-charcoal">{cat.title}</Text>
                <Ionicons name="chevron-forward" size={18} color="#94A3B8" />
             </Pressable>
           ))}
        </View>

        <Text className="text-lg font-bold text-charcoal mb-4 ml-1">ხშირად დასმული კითხვები</Text>
        {FAQ.map((faq, i) => (
          <View key={i} className="bg-white rounded-2xl p-5 mb-3 border border-surface-border shadow-sm">
             <Text className="text-base font-bold text-charcoal mb-2">{faq.q}</Text>
             <Text className="text-sm text-charcoal-light leading-5">{faq.a}</Text>
          </View>
        ))}

        <Text className="text-lg font-bold text-charcoal mt-6 mb-4 ml-1">პირდაპირი კონტაქტი</Text>
        <View className="flex-row gap-3 mb-10">
           <Pressable className="flex-1 bg-white rounded-2xl p-4 border border-surface-border shadow-sm items-center active:bg-surface-tertiary">
              <View className="w-12 h-12 bg-accent-50 rounded-full flex items-center justify-center mb-2">
                 <Ionicons name="call" size={24} color="#3B82F6" />
              </View>
              <Text className="text-sm font-bold text-charcoal">ცხელი ხაზი</Text>
           </Pressable>
           <Pressable className="flex-1 bg-white rounded-2xl p-4 border border-surface-border shadow-sm items-center active:bg-surface-tertiary">
              <View className="w-12 h-12 bg-success-50 rounded-full flex items-center justify-center mb-2">
                 <Ionicons name="chatbubbles" size={24} color="#10B981" />
              </View>
              <Text className="text-sm font-bold text-charcoal">ჩატი</Text>
           </Pressable>
        </View>

      </ScrollView>
    </View>
  );
}
