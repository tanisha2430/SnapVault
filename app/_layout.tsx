import { Stack } from "expo-router";
import { useEffect } from "react";
import * as SplashScreen from "expo-splash-screen";
import { SplashOverlay } from "@/components/SplashOverlay";
import "../global.css";

// Keep native splash visible until we explicitly hide it
SplashScreen.preventAutoHideAsync();

export default function Layout() {
  useEffect(() => {
    // Hide native splash screen after a short delay to ensure smooth transition
    const hideNativeSplash = async () => {
      await new Promise((resolve) => setTimeout(resolve, 100));
      await SplashScreen.hideAsync();
    };

    hideNativeSplash();
  }, []);

  return (
    <>
      <Stack screenOptions={{ headerShown: false }} />
      <SplashOverlay
        logoSource={require("../assets/images/logoo.png")}
        duration={600}
        backgroundColor="#ffffff"
      />
    </>
  );
}
