import { View, Text, Pressable, Modal, Alert } from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";
import * as ImagePicker from "expo-image-picker";
import * as DocumentPicker from "expo-document-picker";
import { Camera, Image as ImageIcon, FileText, X } from "lucide-react-native";

export default function ScanOptions() {
  const router = useRouter();
  const [showUploadOptions, setShowUploadOptions] = useState(false);

const pickImage = async () => {
  const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

  if (!permission.granted) return;

  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ImagePicker.MediaTypeOptions.Images,
    quality: 1,
  });

  if (!result.canceled) {
    setShowUploadOptions(false);
    router.push(
      `../receipt/form?uri=${encodeURIComponent(result.assets[0].uri)}`
    );
  }
};



const pickPdf = async () => {
  const result = await DocumentPicker.getDocumentAsync({
    type: ["application/pdf"],
  });

  if (!result.canceled) {
    setShowUploadOptions(false);
    router.push(
      `../receipt/form?uri=${encodeURIComponent(result.assets[0].uri)}`
    );
  }
};



  return (
    <>
      <View className="flex-1 bg-gray-50 px-6 justify-center">
        <Text className="text-2xl font-bold text-center mb-2">
          Add a receipt
        </Text>
        <Text className="text-gray-500 text-center mb-10">
          Choose how you want to add your document
        </Text>

        {/* Take Photo */}
        <Pressable
          onPress={() => router.push("/scan/camera")}
          className="bg-black py-4 rounded-2xl flex-row items-center justify-center mb-4"
        >
          <Camera color="white" size={20} />
          <Text className="text-white font-semibold ml-2">Take photo</Text>
        </Pressable>

        {/* Upload from gallery */}
        <Pressable
          onPress={() => setShowUploadOptions(true)}
          className="bg-white border border-gray-200 py-4 rounded-2xl flex-row items-center justify-center"
        >
          <ImageIcon size={20} color="#111827" />
          <Text className="text-gray-900 font-semibold ml-2">
            Upload from gallery
          </Text>
        </Pressable>
      </View>

      {/* Upload Options Bottom Sheet */}
      <Modal
        visible={showUploadOptions}
        transparent
        animationType="slide"
        statusBarTranslucent
        onRequestClose={() => setShowUploadOptions(false)}
      >
        <View className="flex-1 justify-end">
          {/* Overlay */}
          <Pressable
            className="absolute inset-0 bg-black/40"
            onPress={() => setShowUploadOptions(false)}
          />

          {/* Sheet */}
          <View className="bg-white rounded-t-2xl p-6">
            <View className="flex-row justify-between items-center mb-4">
              <Text className="text-lg font-semibold">Upload document</Text>
              <Pressable
                className="p-2 bg-gray-100 rounded-full"
                onPress={() => setShowUploadOptions(false)}
              >
                <X size={18} />
              </Pressable>
            </View>

            <Pressable
              onPress={pickImage}
              className="flex-row items-center py-4 border-b border-gray-200"
            >
              <ImageIcon size={20} color="#111827" />
              <Text className="ml-3 font-medium">Upload image</Text>
            </Pressable>

            <Pressable onPress={pickPdf} className="flex-row items-center py-4">
              <FileText size={20} color="#111827" />
              <Text className="ml-3 font-medium">Upload PDF</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </>
  );
}
