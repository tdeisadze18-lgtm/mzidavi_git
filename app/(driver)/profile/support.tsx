import { View, Text, ScrollView, Pressable, TextInput } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

const DRIVER_SUPPORT_CATEGORIES = [
  { id: '1', title: 'გადახდები და ჩარიცხვები', icon: 'wallet' },
  { id: '2', title: 'საკომისიოს გაანგარიშება', icon: 'pie-chart' },
  { id: '3', title: 'მომხმარებელთან კონფლიქტი', icon: 'alert-circle' },
  { id: '4', title: 'ანგარიშის ვერიფიკაცია', icon: 'shield-checkmark' },
  { id: '5', title: 'აპლიკაციის ხარვეზი', icon: 'build' },
];

const DRIVER_FAQ = [
  { q: 'როგორ ითვლება საკომისიო?', a: 'საკომისიო განისაზღვრება სტანდარტულად 10%-ით თითოეულ წარმატებულ შეკვეთაზე. თანხის ჩამოჭრა ხდება ავტომატურად.' },
  { q: 'როდის აისახება ბალანსი?', a: 'ნაღდი ანგარიშსწორებისას თანხა მაშინვე თქვენთანაა. ბარათით გადახდისას კი ბალანსზე აისახება სამუშაოს დასრულებიდან 24 საათში.' },
  { q: 'თუ კლიენტი არ მოვიდა შეხვედრის ადგილზე?', a: 'თქვენ უნდა დააფიქსიროთ რეპორტი. თუ დადასტურდა მომხმარებლის მიერ წესების დარღვევა, თქვენ აგინაზღაურდებათ გამოძახების სტანდარტული ტარიფი.' },
];

export default function DriverSupportScreen() {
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
        <Text className="text-lg font-bold text-charcoal">მძღოლების მხარდაჭერა</Text>
      </View>

      <ScrollView className="flex-1 px-4 pt-6 pb-20" showsVerticalScrollIndicator={false}>
        <View className="mb-8 items-center bg-brand-900 rounded-3xl p-6 shadow-lg shadow-brand-900/20">
           <View className="w-16 h-16 bg-white/10 rounded-full items-center justify-center mb-3">
              <Ionicons name="car-sport" size={32} color="#FFFFFF" />
           </View>
           <Text className="text-xl font-bold text-white mb-2 text-center">ჩვენ თქვენს გვერდით ვართ</Text>
           <Text className="text-sm text-brand-200 text-center">ოპერატიულად დაგეხმარებით გზაზე წარმოქმნილ ნებისმიერ პრობლემაზე</Text>
        </View>

        {/* SOS Button */}
        <Pressable className="bg-danger/10 border border-danger-light rounded-2xl p-4 flex-row items-center mb-8 active:bg-danger/20">
           <View className="w-12 h-12 bg-danger-50 rounded-full flex items-center justify-center mr-4">
              <Ionicons name="warning" size={24} color="#EF4444" />
           </View>
           <View className="flex-1">
              <Text className="text-base font-bold text-danger-dark">სასწრაფო დახმარება</Text>
              <Text className="text-sm text-danger-dark/80">კავშირი ოპერატორთან 1 წუთში</Text>
           </View>
           <Ionicons name="chevron-forward" size={20} color="#EF4444" />
        </Pressable>

        <Text className="text-lg font-bold text-charcoal mb-4 ml-1">პრობლემის დაფიქსირება</Text>
        <View className="bg-white rounded-2xl border border-surface-border shadow-sm mb-8 overflow-hidden">
           {DRIVER_SUPPORT_CATEGORIES.map((cat, index) => (
             <Pressable 
               key={cat.id} 
               className={`flex-row items-center px-5 py-4 active:bg-surface-tertiary ${index !== DRIVER_SUPPORT_CATEGORIES.length - 1 ? 'border-b border-surface-border' : ''}`}
             >
                <View className="w-10 h-10 bg-surface-secondary rounded-full flex items-center justify-center mr-4">
                   <Ionicons name={cat.icon as any} size={20} color="#475569" />
                </View>
                <Text className="flex-1 text-base font-medium text-charcoal">{cat.title}</Text>
                <Ionicons name="chevron-forward" size={18} color="#94A3B8" />
             </Pressable>
           ))}
        </View>

        <Text className="text-lg font-bold text-charcoal mb-4 ml-1">მძღოლების ხშირად დასმული კითხვები</Text>
        {DRIVER_FAQ.map((faq, i) => (
          <View key={i} className="bg-white rounded-2xl p-5 mb-3 border border-surface-border shadow-sm">
             <Text className="text-base font-bold text-brand-900 mb-2">{faq.q}</Text>
             <Text className="text-sm text-charcoal-light leading-5">{faq.a}</Text>
          </View>
        ))}

        <Text className="text-lg font-bold text-charcoal mt-6 mb-4 ml-1">დაგვიკავშირდით</Text>
        <View className="flex-row gap-3 mb-10">
           <Pressable className="flex-1 bg-white rounded-2xl p-4 border border-surface-border shadow-sm items-center active:bg-surface-tertiary">
              <View className="w-12 h-12 bg-accent-50 rounded-full flex items-center justify-center mb-2">
                 <Ionicons name="call" size={24} color="#3B82F6" />
              </View>
              <Text className="text-sm font-bold text-charcoal">ზარი თბილისში</Text>
           </Pressable>
           <Pressable className="flex-1 bg-white rounded-2xl p-4 border border-surface-border shadow-sm items-center active:bg-surface-tertiary">
              <View className="w-12 h-12 bg-success-50 rounded-full flex items-center justify-center mb-2">
                 <Ionicons name="chatbubbles" size={24} color="#10B981" />
              </View>
              <Text className="text-sm font-bold text-charcoal">ჩატი გუნდთან</Text>
           </Pressable>
        </View>

      </ScrollView>
    </View>
  );
}
