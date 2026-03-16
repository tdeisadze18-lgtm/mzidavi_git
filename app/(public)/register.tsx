import { useState } from 'react';
import { View, Text, Pressable, ScrollView, Platform, KeyboardAvoidingView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Input } from '@/components/ui/Input';
import { useAuthStore } from '@/store/authStore';
import { useAppStore } from '@/store/appStore';

const CITIES = ['თბილისი', 'ბათუმი', 'ქუთაისი', 'რუსთავი', 'მთელი საქართველო'];
const CAR_TYPES = ['მიკროავტობუსი', 'პიკაპი', 'სატვირთო', 'სედანი'];

export default function RegisterScreen() {
  const insets = useSafeAreaInsets();
  const login = useAuthStore((s) => s.login);
  const role = useAppStore((s) => s.role) || 'customer';

  // Common State
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Driver Specific State
  const [carType, setCarType] = useState('მიკროავტობუსი');
  const [licensePlate, setLicensePlate] = useState('');
  const [city, setCity] = useState('თბილისი');

  const [isLoading, setIsLoading] = useState(false);

  const handleRegister = async () => {
    setIsLoading(true);
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    // Mock register logic
    await login(
      {
        id: role === 'driver' ? 'd1' : 'c1',
        name: name || (role === 'driver' ? 'დავით კაპანაძე' : 'გიორგი მამალაძე'),
        email: email || 'user@example.com',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
      'mock_access_token',
      'mock_refresh_token'
    );
    setIsLoading(false);

    // Navigation is handled automatically by the Root component
    // intercepting the auth change, but optionally we can force it:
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
        <Text className="text-lg font-bold text-charcoal">ანგარიშის შექმნა</Text>
      </View>

      <ScrollView 
        className="flex-1 px-6" 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: Math.max(insets.bottom, 24) }}
      >
        <View className="mb-8 mt-6">
          <Text className="text-3xl font-bold text-charcoal">
            {role === 'driver' ? 'გახდით მძღოლი' : 'რეგისტრაცია'}
          </Text>
          <Text className="mt-2 text-base text-charcoal-lighter">
            {role === 'driver' 
              ? 'შეავსეთ ინფორმაცია და დაიწყეთ შემოსავლის მიღება' 
              : 'შექმენით ანგარიში ტვირთის მარტივად გასაგზავნად'}
          </Text>
        </View>

        {/* Common Fields */}
        <Text className="mb-4 text-sm font-bold text-charcoal-lighter uppercase tracking-wider">
          პირადი ინფორმაცია
        </Text>

        <Input
          label="სახელი და გვარი *"
          placeholder="მაგ: გიორგი მამალაძე"
          value={name}
          onChangeText={setName}
          autoCapitalize="words"
          autoComplete="name"
        />

        <Input
          label="მობილურის ნომერი *"
          placeholder="5XX XX XX XX"
          keyboardType="phone-pad"
          value={phone}
          onChangeText={setPhone}
          autoComplete="tel"
        />

        <Input
          label="ელ. ფოსტა *"
          placeholder="მაგ: giorgi@example.com"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
          autoComplete="email"
        />

        <Input
          label="პაროლი *"
          placeholder="••••••••"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
          autoComplete="new-password"
        />

        {/* Driver Specific Fields */}
        {role === 'driver' && (
          <View className="mt-6">
            <Text className="mb-4 text-sm font-bold text-charcoal-lighter uppercase tracking-wider">
              ავტომობილის მონაცემები
            </Text>

            <Text className="mb-2 text-sm font-medium text-charcoal">მანქანის ტიპი *</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-4">
              {CAR_TYPES.map((type) => (
                <Pressable
                  key={type}
                  onPress={() => setCarType(type)}
                  className={`mr-2 rounded-full px-4 py-2 ${
                    carType === type ? 'bg-brand-900' : 'border border-surface-border bg-white'
                  }`}
                >
                  <Text
                    className={`text-sm ${carType === type ? 'font-medium text-white' : 'text-charcoal-light'}`}
                  >
                    {type}
                  </Text>
                </Pressable>
              ))}
            </ScrollView>

            <Input
              label="სახელმწიფო ნომერი *"
              placeholder="მაგ: AA-123-AA"
              value={licensePlate}
              onChangeText={setLicensePlate}
              autoCapitalize="characters"
            />

            <Text className="mb-2 mt-2 text-sm font-medium text-charcoal">სამუშაო ქალაქი / რეგიონი *</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-2">
              {CITIES.map((c) => (
                <Pressable
                  key={c}
                  onPress={() => setCity(c)}
                  className={`mr-2 rounded-full px-4 py-2 ${
                    city === c ? 'bg-brand-900' : 'border border-surface-border bg-white'
                  }`}
                >
                  <Text
                    className={`text-sm ${city === c ? 'font-medium text-white' : 'text-charcoal-light'}`}
                  >
                    {c}
                  </Text>
                </Pressable>
              ))}
            </ScrollView>
          </View>
        )}

        <Pressable
          onPress={handleRegister}
          disabled={isLoading}
          className={`mt-10 flex-row items-center justify-center rounded-2xl py-[18px] shadow-sm active:bg-brand-800 ${
            isLoading ? 'bg-brand-900/70' : 'bg-brand-900'
          }`}
        >
          <Text className="text-base font-bold text-white">
            {isLoading ? 'მიმდინარეობს...' : 'რეგისტრაცია'}
          </Text>
        </Pressable>

        <View className="mt-6 flex-row justify-center pb-8">
          <Text className="text-sm text-charcoal-lighter">უკვე გაქვთ ანგარიში? </Text>
          <Pressable onPress={() => router.push('/(public)/login')}>
            <Text className="text-sm font-bold text-brand-900">შესვლა</Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
