import { Redirect, Stack } from "expo-router";

const isLogeedIn = false;

export default function AuthLayout() {
  console.log("redirect to login");
  if (!isLogeedIn) {
    return <Redirect href={"/login"} />;
  }

  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    />
  );
}
