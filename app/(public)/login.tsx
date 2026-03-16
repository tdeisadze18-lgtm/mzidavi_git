import { useState } from 'react';
import { View, Text, Pressable, ScrollView, Platform, KeyboardAvoidingView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Input } from '@/components/ui/Input';
import { useAuthStore } from '@/store/authStore';
import { useAppStore } from '@/store/appStore';

export default function LoginScreen() {
  const insets = useSafeAreaInsets();
  const login = useAuthStore((s) => s.login);
  // Default to picking up current role preference, but practically a login response determines this
  const role = useAppStore((s) => s.role) || 'customer'; 

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
    setIsLoading(true);
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    // Mock login logic - automatically succeeds
    await login(
      {
        id: role === 'driver' ? 'd1' : 'c1',
        name: role === 'driver' ? 'დავით კაპანაძე' : 'გიორგი მამალაძე',
        email: email || 'user@example.com',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      'mock_access_token',
      'mock_refresh_token'
    );
    setIsLoading(false);

    // Directing gracefully based on local store (would be dynamic from API)
    if (role === 'customer') {
      router.replace('/(customer)');
    } else {
      router.replace('/(driver)');
    }
  };

  return (
    <KeyboardAvoidingView 
      className="flex-1 bg-white" 
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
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
        <Text className="text-lg font-bold text-charcoal">სისტემაში შესვლა</Text>
      </View>

      <ScrollView 
        className="flex-1 px-6" 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: Math.max(insets.bottom, 24) }}
      >
        <View className="mb-10 mt-6 items-center">
          <View className="mb-4 h-20 w-20 items-center justify-center rounded-3xl bg-brand-50">
            <Ionicons name="person" size={40} color="#0F2B5B" />
          </View>
          <Text className="text-3xl font-bold text-charcoal">მოგესალმებით</Text>
          <Text className="mt-2 text-center text-base text-charcoal-lighter">
            პროფილში შესასვლელად გამოიყენეთ თქვენი მონაცემები
          </Text>
        </View>

        <Input
          label="ელ. ფოსტა ან ტელეფონი"
          placeholder="მაგ: 599 12 34 56"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
          autoComplete="email"
        />

        <Input
          label="პაროლი"
          placeholder="••••••••"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
          autoComplete="password"
        />

        <View className="-mt-1 mb-6 flex-row justify-end">
          <Pressable onPress={() => router.push('/(public)/forgot-password')} className="py-2">
            <Text className="text-sm font-bold text-brand-900">
              დაგავიწყდათ პაროლი?
            </Text>
          </Pressable>
        </View>

        <Pressable
          onPress={handleLogin}
          disabled={isLoading}
          className={`flex-row items-center justify-center rounded-2xl py-[18px] shadow-sm active:bg-brand-800 ${
            isLoading ? 'bg-brand-900/70' : 'bg-brand-900'
          }`}
        >
          <Text className="text-base font-bold text-white">
            {isLoading ? 'მიმდინარეობს...' : 'შესვლა'}
          </Text>
        </Pressable>

        <View className="mt-8 flex-row justify-center pb-8">
          <Text className="text-sm text-charcoal-lighter">არ გაქვთ ანგარიში? </Text>
          <Pressable onPress={() => router.push('/(public)/role-selection')}>
            <Text className="text-sm font-bold text-brand-900">რეგისტრაცია</Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
