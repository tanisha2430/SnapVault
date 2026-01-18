import { View, Text } from "react-native";
import { APP_TEXT } from "@/constants/appText";

export const EmptyState = () => (
  <View className="flex-1 items-center justify-center">
    <Text className="text-lg font-semibold">{APP_TEXT.emptyTitle}</Text>
    <Text className="text-gray-500 mt-1">{APP_TEXT.emptySubtitle}</Text>
  </View>
);
