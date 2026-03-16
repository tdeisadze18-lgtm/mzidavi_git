import { Stack } from 'expo-router';

export default function DriverProfileLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="vehicle" options={{ presentation: 'card' }} />
      <Stack.Screen name="verification" options={{ presentation: 'card' }} />
      <Stack.Screen name="support" options={{ presentation: 'modal' }} />
    </Stack>
  );
}
