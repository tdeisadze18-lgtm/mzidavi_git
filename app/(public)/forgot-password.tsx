import { useState } from 'react';
import { View, Text, Pressable, ScrollView, Alert, Platform, KeyboardAvoidingView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Input } from '@/components/ui/Input';

export default function ForgotPasswordScreen() {
  const insets = useSafeAreaInsets();
  const [email, setEmail] = useState('');
  const [isSent, setIsSent] = useState(false);

  const handleReset = () => {
    if (!email) {
      Alert.alert('შეცდომა', 'გთხოვთ შეიყვანოთ ელ. ფოსტა ან ნომერი');
      return;
    }
    
    // Simulate API logic
    setIsSent(true);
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
        <Text className="text-lg font-bold text-charcoal">პაროლის აღდგენა</Text>
      </View>

      <ScrollView 
        className="flex-1 px-6" 
        showsVerticalScrollIndicator={false}
      >
        {!isSent ? (
          <>
            <View className="mb-8 mt-6">
              <Text className="text-3xl font-bold text-charcoal">დაგავიწყდათ?</Text>
              <Text className="mt-3 text-base leading-6 text-charcoal-lighter">
                შეიყვანეთ თქვენი ელ. ფოსტა ან ნომერი და ჩვენ გამოგიგზავნით ბმულს პაროლის აღსადგენად.
              </Text>
            </View>

            <Input
              label="ელ. ფოსტა ან ნომერი"
              placeholder="მაგ: giorgi@example.com"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />

            <Pressable
              onPress={handleReset}
              className="mt-6 flex-row items-center justify-center rounded-2xl bg-brand-900 py-[18px] active:bg-brand-800"
            >
              <Text className="text-base font-bold text-white">ბმულის გაგზავნა</Text>
            </Pressable>
          </>
        ) : (
          <View className="mt-16 items-center">
            <View className="mb-6 h-24 w-24 items-center justify-center rounded-full bg-success-light">
              <Ionicons name="mail-open" size={48} color="#059669" />
            </View>
            <Text className="text-center text-2xl font-bold text-charcoal">ელ. ფოსტა გაგზავნილია</Text>
            <Text className="mt-3 text-center text-base leading-6 text-charcoal-lighter">
              შეამოწმეთ თქვენი ელ. ფოსტა. პაროლის აღდგენის ბმული გაგზავნილია {email} მისამართზე.
            </Text>
            
            <Pressable
              onPress={() => router.push('/(public)/login')}
              className="mt-10 w-full flex-row items-center justify-center rounded-2xl border-2 border-surface-border py-[18px] active:bg-surface-tertiary"
            >
              <Text className="text-base font-bold text-charcoal">დაბრუნება შესვლაზე</Text>
            </Pressable>
          </View>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
