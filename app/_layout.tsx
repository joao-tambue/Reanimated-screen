import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: {
        backgroundColor: '#ffffff',
        },
        headerShadowVisible: false,
        headerShown: false,
      }}
    >
      <Stack.Screen options={{ headerShown: false }} name="index" />
      <Stack.Screen name="Chat" options={ { headerShown: false } } />
    </Stack>
  );
}
