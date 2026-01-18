import {
  View,
  Text,
  Image,
  Pressable,
  Modal,
  Dimensions,
  ScrollView,
  Linking,
} from "react-native";
import { useState } from "react";
import { Receipt } from "@/types/receipt";
import { daysLeft } from "@/utils/date";
import { receiptService } from "@/services/receiptService";
import { Trash2, Calendar, FileText, Expand, Edit2 } from "lucide-react-native";
import { DeleteReceiptModal } from "./DeleteReceiptModal";
import ImageZoom from "react-native-image-pan-zoom";
import { BottomSheetModal } from "./DetailsModal";
import { PrimaryButton } from "./PrimaryButton";
import { useRouter } from "expo-router";
import { openFileSafely } from "@/utils/openPdf";


export const ReceiptCard = ({
  receipt,
  onDeleted,
}: {
  receipt: Receipt;
  onDeleted: () => void;
}) => {
  const [showDelete, setShowDelete] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  const handleDelete = async () => {
    await receiptService.remove(receipt.id);
    setShowDelete(false);
    onDeleted();
  };

  const daysRemaining = daysLeft(receipt.expiresAt);
  const isExpiringSoon = daysRemaining <= 7;
  const isExpired = daysRemaining < 0;
  const router = useRouter();

  const { width, height } = Dimensions.get("window");

  return (
    <>
      <View className="bg-white rounded-2xl p-4 mb-4 shadow-sm border border-gray-100">
        <View className="flex-row">
          {/* Receipt Image with Expand Arrow */}
          <View className="relative">
            {/* <Image
              source={{ uri: receipt.localUri }}
              className="h-32 w-32 rounded-xl"
              resizeMode="cover"
            /> */}
            {receipt.fileType === "pdf" ? (
              <View className="h-32 w-32 rounded-xl bg-gray-100 items-center justify-center">
                <FileText size={32} color="#374151" />
                <Text className="text-xs text-gray-600 mt-1">PDF</Text>
              </View>
            ) : (
              <Image
                source={{ uri: receipt.localUri }}
                className="h-32 w-32 rounded-xl"
                resizeMode="cover"
              />
            )}

            {/* Preview Arrow */}
            <Pressable
              onPress={() => setShowPreview(true)}
              className="absolute top-2 right-2 bg-white rounded-full p-1 shadow"
            >
              <Expand size={18} color="#374151" />
            </Pressable>
          </View>

          {/* Info Section */}
          <View className="flex-1 ml-4 justify-between">
            <Pressable onPress={() => setShowDetails(true)}>
              {/* Top Section - Title & Delete */}
              <View className="flex-row justify-between items-start">
                <View className="flex-1 mr-2">
                  <Text
                    className="text-gray-900 font-bold text-base mb-1"
                    numberOfLines={2}
                  >
                    {receipt.docName || "Unnamed Document"}
                  </Text>

                  {receipt.docType && (
                    <View className="flex-row items-center mb-2">
                      <FileText size={14} color="#6B7280" />
                      <Text
                        className="text-gray-600 text-sm ml-1"
                        numberOfLines={1}
                      >
                        {receipt.docType}
                      </Text>
                    </View>
                  )}
                </View>

                {/* Delete */}
                <Pressable
                  onPress={() => setShowDelete(true)}
                  className="p-2 bg-red-50 rounded-lg"
                >
                  <Trash2 size={14} color="#EF4444" />
                </Pressable>

                <Pressable
                  onPress={() =>
                    router.push({
                      pathname: "/receipt/form",
                      params: {
                        id: receipt.id, // pass existing receipt id
                        docName: receipt.docName,
                        docType: receipt.docType,
                        description: receipt.description,
                        startDate: receipt.startDate,
                        endDate: receipt.endDate,
                        expiryDays: Math.ceil(
                          (receipt.expiresAt - receipt.createdAt) /
                            (1000 * 60 * 60 * 24)
                        ),
                        uri: receipt.localUri,
                      },
                    })
                  }
                  className="p-2 bg-blue-50 rounded-lg ml-2"
                >
                  <Edit2 size={14} color="#3B82F6" />
                </Pressable>
              </View>

              {/* Description */}
              {receipt.description && (
                <Text className="text-gray-500 text-xs mb-2" numberOfLines={2}>
                  {receipt.description}
                </Text>
              )}

              {/* Bottom Section - Expiry Badge */}
              <View
                className={`self-start px-3 py-1.5 rounded-full flex-row items-center ${
                  isExpired
                    ? "bg-red-100"
                    : isExpiringSoon
                    ? "bg-orange-100"
                    : "bg-green-100"
                }`}
              >
                <Calendar
                  size={12}
                  color={
                    isExpired
                      ? "#EF4444"
                      : isExpiringSoon
                      ? "#F97316"
                      : "#10B981"
                  }
                />
                <Text
                  className={`text-xs font-semibold ml-1 ${
                    isExpired
                      ? "text-red-600"
                      : isExpiringSoon
                      ? "text-orange-600"
                      : "text-green-600"
                  }`}
                >
                  {isExpired
                    ? `Expired ${Math.abs(daysRemaining)} days ago`
                    : `${daysRemaining} days left`}
                </Text>
              </View>
            </Pressable>
          </View>
        </View>
      </View>

      {/* Delete Modal */}
      <DeleteReceiptModal
        visible={showDelete}
        onCancel={() => setShowDelete(false)}
        onConfirm={handleDelete}
      />

      {/* Preview Modal */}
      <Modal visible={showPreview} transparent={true} animationType="fade">
        <View className="flex-1 bg-black">
          <Pressable
            className="absolute top-12 right-6 z-50"
            onPress={() => setShowPreview(false)}
          >
            <Text className="text-white text-2xl font-bold">×</Text>
          </Pressable>

          {/* <ImageZoom
            {...({
              cropWidth: width,
              cropHeight: height,
              imageWidth: width,
              imageHeight: height,
            } as any)}
          >
            <Image
              source={{ uri: receipt.localUri }}
              style={{ width: width, height: height, resizeMode: "contain" }}
            />
          </ImageZoom> */}
          {receipt.fileType === "pdf" ? (
            <Pressable
              //   onPress={() => Linking.openURL(receipt.localUri)}
              onPress={() => openFileSafely(receipt.localUri)}
              className="flex-1 items-center justify-center"
            >
              <FileText size={64} color="white" />
              <Text className="text-white mt-4 text-lg">Tap to open PDF</Text>
            </Pressable>
          ) : (
            <ImageZoom
              {...({
                cropWidth: width,
                cropHeight: height,
                imageWidth: width,
                imageHeight: height,
              } as any)}
            >
              <Image
                source={{ uri: receipt.localUri }}
                style={{ width, height, resizeMode: "contain" }}
              />
            </ImageZoom>
          )}
        </View>
      </Modal>

      {/* Bottom Sheet Details */}
      <BottomSheetModal
        visible={showDetails}
        onClose={() => setShowDetails(false)}
        title={receipt.docName || "Unnamed Document"}
        footer={
          <PrimaryButton
            title="Preview full document"
            onPress={() => setShowPreview(true)}
          />
        }
      >
        <Text className="text-gray-800 font-medium">Receipt Type</Text>
        <Text className="text-gray-600 mb-3">{receipt.docType}</Text>
        {receipt.description && (
          <>
            <Text className="text-gray-800 font-medium">
              Receipt Description
            </Text>
            <Text className="text-gray-800 mb-4">{receipt.description}</Text>
          </>
        )}
        <View
          className={`self-start px-2 py-1 rounded-full mb-4 ${
            isExpired
              ? "bg-red-100"
              : isExpiringSoon
              ? "bg-orange-100"
              : "bg-green-100"
          }`}
        >
          <Text
            className={`text-xs font-semibold ${
              isExpired
                ? "text-red-600"
                : isExpiringSoon
                ? "text-orange-600"
                : "text-green-600"
            }`}
          >
            {isExpired
              ? `Expired ${Math.abs(daysRemaining)} days ago`
              : `Will expire in ${daysRemaining} days`}
          </Text>
        </View>

        {/* <ScrollView horizontal showsHorizontalScrollIndicator={false}> */}
        <Image
          source={{ uri: receipt.localUri }}
          // style={{ width: 250, height: 250, borderRadius: 12 }}
          className="w-full h-80 rounded-xl"
          resizeMode="contain"
        />
        {/* </ScrollView> */}
      </BottomSheetModal>
    </>
  );
};
