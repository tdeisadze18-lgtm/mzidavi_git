import { View, Text, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function WelcomeScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View className="flex-1 bg-white">
      {/* Top Graphic Area */}
      <View className="flex-1 items-center justify-center bg-brand-900 rounded-b-[48px] px-8 pt-10 overflow-hidden relative">
        {/* Decorative Background Elements */}
        <View className="absolute top-20 -right-16 h-64 w-64 rounded-full bg-white/5" />
        <View className="absolute -bottom-10 -left-10 h-48 w-48 rounded-full bg-brand-800/50" />
        
        <View className="mb-8 h-28 w-28 items-center justify-center rounded-3xl bg-white shadow-2xl shadow-black/20 z-10">
          <Ionicons name="cube" size={56} color="#0F2B5B" />
        </View>

        <Text className="text-center text-4xl font-bold tracking-widest text-white z-10">
          მზიდავი
        </Text>
        <Text className="mt-4 text-center text-lg leading-7 text-brand-100 z-10 w-full max-w-xs">
          ყველაზე სწრაფი და სანდო{'\n'}გადაზიდვები მთელ საქართველოში
        </Text>
      </View>

      {/* Actions Area */}
      <View
        className="px-6 pt-10"
        style={{ paddingBottom: Math.max(insets.bottom, 24) }}
      >
        <Text className="mb-6 text-center text-charcoal-lighter">
          დაიწყე ახლავე — აირჩიე ქმედება
        </Text>

        <Pressable
          onPress={() => router.push('/(public)/role-selection')}
          className="mb-4 flex-row items-center justify-center rounded-2xl bg-brand-900 py-[18px] shadow-lg shadow-brand-900/20 active:bg-brand-800"
        >
          <Text className="text-base font-bold text-white">რეგისტრაცია</Text>
        </Pressable>

        <Pressable
          onPress={() => router.push('/(public)/login')}
          className="mb-4 flex-row items-center justify-center rounded-2xl border-2 border-surface-border bg-white py-[16px] active:bg-surface-tertiary"
        >
          <Text className="text-base font-bold text-charcoal">შესვლა</Text>
        </Pressable>
      </View>
    </View>
  );
}
