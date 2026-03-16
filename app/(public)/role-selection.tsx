import { View, Text, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppStore } from '@/store/appStore';

export default function RoleSelectionScreen() {
  const insets = useSafeAreaInsets();
  const setRole = useAppStore((s) => s.setRole);

  const proceedToRegister = (role: 'customer' | 'driver') => {
    setRole(role);
    router.push('/(public)/register');
  };

  return (
    <View className="flex-1 bg-surface-secondary">
      <View
        className="flex-row items-center border-b border-surface-border bg-white px-4 pb-4"
        style={{ paddingTop: insets.top + 8 }}
      >
        <Pressable
          onPress={() => router.back()}
          className="mr-3 h-10 w-10 items-center justify-center rounded-full bg-surface-tertiary"
        >
          <Ionicons name="arrow-back" size={22} color="#1E293B" />
        </Pressable>
        <Text className="text-lg font-bold text-charcoal">ანგარიშის შექმნა</Text>
      </View>

      <View className="flex-1 px-6 pt-8">
        <Text className="mb-2 text-2xl font-bold text-charcoal">
          აირჩიეთ მიმართულება
        </Text>
        <Text className="mb-8 text-base text-charcoal-lighter">
          როგორ გსურთ პლატფორმის გამოყენება?
        </Text>

        <Pressable
          onPress={() => proceedToRegister('customer')}
          className="mb-4 flex-row items-center rounded-2xl border-2 border-surface-border bg-white p-5 active:border-accent active:bg-accent-50"
        >
          <View className="mr-4 h-14 w-14 items-center justify-center rounded-2xl bg-accent-50">
            <Ionicons name="person" size={28} color="#3B82F6" />
          </View>
          <View className="flex-1">
            <Text className="text-base font-bold text-charcoal">მომხმარებელი</Text>
            <Text className="mt-0.5 text-sm text-charcoal-lighter">
              გაგზავნეთ ტვირთი ან გადაიტანეთ ნივთები
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#94A3B8" />
        </Pressable>

        <Pressable
          onPress={() => proceedToRegister('driver')}
          className="flex-row items-center rounded-2xl border-2 border-surface-border bg-white p-5 active:border-brand-500 active:bg-brand-50"
        >
          <View className="mr-4 h-14 w-14 items-center justify-center rounded-2xl bg-brand-50">
            <Ionicons name="car" size={28} color="#0F2B5B" />
          </View>
          <View className="flex-1">
            <Text className="text-base font-bold text-charcoal">მძღოლი</Text>
            <Text className="mt-0.5 text-sm text-charcoal-lighter">
              იპოვეთ შეკვეთები და გამოიმუშავეთ თავისუფალ დროს
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#94A3B8" />
        </Pressable>
      </View>
    </View>
  );
}
