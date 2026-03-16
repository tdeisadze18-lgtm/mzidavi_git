import { Stack } from 'expo-router';

export default function ProfileLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="saved-addresses" options={{ presentation: 'card' }} />
      <Stack.Screen name="payment-methods" options={{ presentation: 'card' }} />
      <Stack.Screen name="support" options={{ presentation: 'modal' }} />
    </Stack>
  );
}
