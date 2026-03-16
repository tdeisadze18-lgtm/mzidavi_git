import { Redirect } from 'expo-router';
import { useAuthStore } from '@/store/authStore';
import { useAppStore } from '@/store/appStore';
import { View, Text, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';

export default function RootIndex() {
  const { isAuthenticated, isLoading } = useAuthStore();
  const role = useAppStore((s) => s.role);
  const hasOnboarded = useAppStore((s) => s.hasOnboarded);
  const [showSplash, setShowSplash] = useState(true);

  // Keep the splash screen for at least 1.5 seconds to show off the brand
  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    if (!isLoading) {
      timeout = setTimeout(() => setShowSplash(false), 1500);
    }
    return () => clearTimeout(timeout);
  }, [isLoading]);

  if (isLoading || showSplash) {
    return (
      <View className="flex-1 items-center justify-center bg-brand-900">
        <View className="items-center">
          <View className="mb-6 h-28 w-28 items-center justify-center rounded-3xl bg-white shadow-lg">
            <Ionicons name="cube" size={56} color="#0F2B5B" />
          </View>
          <Text className="text-4xl font-bold tracking-wider text-white">მზიდავი</Text>
          <Text className="mt-2 text-sm uppercase tracking-[0.2em] text-accent">მზიდავი აპლიკაცია</Text>
          
          <ActivityIndicator className="mt-12" size="large" color="#3B82F6" />
        </View>
      </View>
    );
  }

  if (!hasOnboarded) {
    return <Redirect href="/(public)/onboarding" />;
  }

  if (!isAuthenticated) {
    return <Redirect href="/(public)/welcome" />;
  }

  if (role === 'customer') {
    return <Redirect href="/(customer)" />;
  }

  if (role === 'driver') {
    return <Redirect href="/(driver)" />;
  }

  // Fallback
  return <Redirect href="/(public)/welcome" />;
}
