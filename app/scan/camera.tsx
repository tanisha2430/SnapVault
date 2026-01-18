import { CameraView, useCameraPermissions } from "expo-camera";
import { View, Pressable, Text, ActivityIndicator } from "react-native";
import { useRef, useState } from "react";
import { useRouter } from "expo-router";

export default function CameraScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef<CameraView>(null);
  const [cameraReady, setCameraReady] = useState(false);
  const [capturing, setCapturing] = useState(false);
  const router = useRouter();

  // Permission loading
  if (!permission) {
    return (
      <View className="flex-1 items-center justify-center">
        <ActivityIndicator />
      </View>
    );
  }

  // Permission denied
  if (!permission.granted) {
    return (
      <View className="flex-1 items-center justify-center px-6">
        <Text className="text-lg text-center mb-4">
          Camera permission is required
        </Text>
        <Pressable
          onPress={requestPermission}
          className="bg-black px-6 py-3 rounded-xl"
        >
          <Text className="text-white font-semibold">Allow Camera</Text>
        </Pressable>
      </View>
    );
  }

  const takePhoto = async () => {
    if (!cameraReady || capturing) return;

    try {
      setCapturing(true);

      const photo = await cameraRef.current?.takePictureAsync({
        skipProcessing: true,
        quality: 0.9,
      });

      if (!photo?.uri) return;

      // await receiptService.save(photo.uri, 30);
      // router.replace("/(tabs)");
       router.push({
         pathname: "/receipt/form",
         params: { uri: photo.uri }, // send image URI to form
       });
    } finally {
      setCapturing(false);
    }
  };

  return (
    <View className="flex-1 bg-black">
      <CameraView
        ref={cameraRef}
        // className="flex-1"
        style={{ flex: 1, width: "100%", height: "100%" }}
        onCameraReady={() => setCameraReady(true)}
      />

      {/* Overlay */}
      <View className="absolute bottom-10 w-full items-center">
        {!cameraReady ? (
          <ActivityIndicator color="white" />
        ) : (
          <Pressable
            onPress={takePhoto}
            className="bg-white w-20 h-20 rounded-full items-center justify-center"
          >
            <Text className="text-2xl">📸</Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}
