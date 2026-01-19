import { useEffect, useRef, useState } from "react";
import { View, Animated, Image, StyleSheet } from "react-native";

type SplashOverlayProps = {
  logoSource: any;
  duration?: number;
  backgroundColor?: string;
};

export const SplashOverlay = ({
  logoSource,
  duration = 600,
  backgroundColor = "#ffffff",
}: SplashOverlayProps) => {
  const [isVisible, setIsVisible] = useState(true);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;

  useEffect(() => {
    // Start fade in and scale up animation
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration,
        useNativeDriver: true,
      }),
    ]).start(() => {
      // Unmount component after animation completes
      setIsVisible(false);
    });
  }, []);

  if (!isVisible) {
    return null;
  }

  return (
    <View style={[styles.overlay, { backgroundColor }]} pointerEvents="none">
      <Animated.View
        style={[
          styles.logoContainer,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        <Image source={logoSource} style={styles.logo} resizeMode="contain" />
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 9999,
  },
  logoContainer: {
    justifyContent: "center",
    alignItems: "center",
  },
  logo: {
    width: 200,
    height: 200,
  },
});
