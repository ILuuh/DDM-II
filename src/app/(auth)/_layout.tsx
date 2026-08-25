import { Redirect, Stack } from "expo-router";

const isLogeedIn = true;

export default function AuthLayout() {
  console.log("redirect to login");
  if (!isLogeedIn) {
    return <Redirect href="/login" />;
  }

  return (
    <Stack>
      <Stack.Screen
        name="(dash)"
        options={{
          headerShown: false,
        }}
      />
      </Stack>
  );
}
