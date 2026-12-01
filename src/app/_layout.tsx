import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="onboarding-info" />
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="tabs" />
      <Stack.Screen name="recharge" options={{ presentation: 'card' }} />
      <Stack.Screen name="historia" options={{ presentation: 'card' }} />
    </Stack>
  );
}