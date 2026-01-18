// components/PageLayout.tsx
import { View, Text, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { ChevronLeft } from "lucide-react-native";

type Props = {
  title: string;
  children: React.ReactNode;
  showBack?: boolean; // optional to hide back button
};

export const PageLayout = ({ title, children, showBack = true }: Props) => {
  const router = useRouter();

  return (
    <View className="flex-1 bg-gray-100">
      {/* Header */}
      <View className="bg-white px-4 py-4 mt-12 flex-row items-center shadow border-b border-gray-200">
        {showBack && (
          <Pressable
            onPress={() => router.back()}
            className="p-2 rounded-full mr-2"
          >
            <ChevronLeft size={24} color="#111827" />
          </Pressable>
        )}
        <Text className="text-xl font-bold text-gray-900">{title}</Text>
      </View>

      {/* Content */}
      <View className="flex-1">{children}</View>
    </View>
  );
};
