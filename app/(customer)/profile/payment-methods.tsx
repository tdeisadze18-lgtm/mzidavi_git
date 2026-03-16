import { View, Text, ScrollView, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { EmptyState } from '@/components/ui/EmptyState';

export default function PaymentMethodsScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View className="flex-1 bg-surface-secondary">
      <View
        className="flex-row items-center bg-white px-4 pb-4 border-b border-surface-border"
        style={{ paddingTop: insets.top + 8 }}
      >
        <Pressable
          onPress={() => router.back()}
          className="mr-3 h-10 w-10 items-center justify-center rounded-full bg-surface-tertiary"
        >
          <Ionicons name="arrow-back" size={22} color="#1E293B" />
        </Pressable>
        <Text className="text-lg font-bold text-charcoal">გადახდის მეთოდები</Text>
      </View>

      <ScrollView className="flex-1" contentContainerStyle={{ padding: 16 }}>
        <View className="mb-4 rounded-2xl border border-success-light bg-success-light/20 p-5">
          <View className="flex-row items-center">
            <Ionicons name="cash-outline" size={24} color="#059669" />
            <Text className="ml-3 text-lg font-bold text-charcoal">ნაღდი ანგარიშსწორება</Text>
          </View>
          <Text className="mt-2 text-sm text-charcoal-light">გადახდა ხდება უშუალოდ მძღოლთან ნივთის ჩაბარებისას</Text>
        </View>

        <Pressable className="mt-4 flex-row items-center justify-center rounded-2xl border-2 border-surface-border bg-white py-4 active:bg-surface-tertiary">
          <Ionicons name="card-outline" size={20} color="#0F2B5B" />
          <Text className="ml-2 text-base font-bold text-brand-900">ბარათის დამატება</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}
