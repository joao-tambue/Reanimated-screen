import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: {
        backgroundColor: '#ffffff',
        },
        headerShadowVisible: false,
      }}
    >
      <Stack.Screen options={{ headerShown: false }} name="index" />
    </Stack>
  );
}
