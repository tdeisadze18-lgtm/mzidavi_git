import { View, Text, ScrollView, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { EmptyState } from '@/components/ui/EmptyState';

export default function SavedAddressesScreen() {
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
        <Text className="text-lg font-bold text-charcoal">შენახული მისამართები</Text>
      </View>

      <ScrollView className="flex-1" contentContainerStyle={{ padding: 16 }}>
        <EmptyState
          icon="location-outline"
          title="მისამართები არ გაქვთ"
          subtitle="ნივთების სწრაფად გაგზავნისთვის დაამატეთ ხშირად გამოყენებული მისამართები"
        />
        <Pressable className="mt-6 flex-row items-center justify-center rounded-2xl bg-brand-900 py-4 active:bg-brand-800">
          <Ionicons name="add" size={20} color="#FFFFFF" />
          <Text className="ml-2 text-base font-bold text-white">მისამართის დამატება</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}
