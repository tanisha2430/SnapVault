import { ScrollView, View, Text, Image, ActivityIndicator } from "react-native";
import { useReceipts } from "@/hooks/useReceipts";
import { useCleanup } from "@/hooks/useCleanup";
import { EmptyState } from "@/components/files/EmptyState";
import { ReceiptCard } from "@/components/files/ReceiptCard";

export default function Home() {
  useCleanup();
  const { receipts, refresh, loading } = useReceipts();

  return (
    <View className="flex-1 bg-gray-50">
      {/* Sticky Header */}
      <View className="bg-white pt-12 pb-5 shadow-sm">
        <View className="flex-row items-center mb-3">
          {/* Logo */}
          <Image
            source={require("../../assets/images/logoo.png")}
            className="h-10 w-10 mt-1"
            resizeMode="contain"
          />

          {/* App Title */}
          <Text className="text-3xl font-bold text-gray-900">SnapVault</Text>
        </View>

        {/* Subtitle */}
        <View className="px-4">
          <Text className="text-lg font-medium text-gray-900">
            Snap. Save. Secure.
          </Text>
          <Text className="text-gray-500 text-sm leading-5">
            Hi! You can capture or upload your receipts here and track expiry
            easily.
          </Text>
        </View>
      </View>

      {/* Receipt List */}
      {loading ? (
        // Loader while fetching receipts
        <View className="flex-1 justify-center items-center">
          <ActivityIndicator size="large" color="#3B82F6" />
        </View>
      ) : receipts.length === 0 ? (
        // Show empty state only if loaded and no receipts
        <EmptyState />
      ) : (
        <ScrollView
          className="px-4 pt-4"
          contentContainerStyle={{ paddingBottom: 80 }}
          showsVerticalScrollIndicator={false}
        >
          {receipts.map((r) => (
            <ReceiptCard key={r.id} receipt={r} onDeleted={refresh} />
          ))}
        </ScrollView>
      )}
    </View>
  );
}
