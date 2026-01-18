import {
  View,
  Text,
  TextInput,
  Image,
  Pressable,
  Platform,
} from "react-native";
import { useEffect, useState } from "react";
import { PrimaryButton } from "@/components/files/PrimaryButton";
import { receiptService } from "@/services/receiptService";
import { useRouter, useLocalSearchParams } from "expo-router";
import DateTimePicker from "@react-native-community/datetimepicker";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { saveReceipts } from "@/services/storage/localStorage";
import { PageLayout } from "@/components/PageLayout";
import { FileText } from "lucide-react-native";


export default function ReceiptForm() {
  const router = useRouter();
  const params = useLocalSearchParams<{
    id?: string;
    uri?: string;
    docName?: string;
    docType?: string;
    description?: string;
    startDate?: string;
    endDate?: string;
    fileType?: string
    expiryDays?: string;
  }>();

  const isEdit = !!params.id;

  // Prefill states
  const [docType, setDocType] = useState(params.docType || "");
  const [docName, setDocName] = useState(params.docName || "");
  const [expiry, setExpiry] = useState(params.expiryDays?.toString());
  const [desc, setDesc] = useState(params.description || "");
  const [startDate, setStartDate] = useState(
    params.startDate ? new Date(parseInt(params.startDate)) : undefined
  );
  const [endDate, setEndDate] = useState(
    params.endDate ? new Date(parseInt(params.endDate)) : undefined
  );
  const [showStartPicker, setShowStartPicker] = useState(false);
  const [showEndPicker, setShowEndPicker] = useState(false);
  
  const [snackbar, setSnackbar] = useState("");


  const imageUri = params.uri!;
  const isFormValid = docType.trim().length > 0 && docName.trim().length > 0;
  const isPdf = (uri?: string) => uri?.toLowerCase().endsWith(".pdf");

  useEffect(() => {
    if (snackbar) {
      const timer = setTimeout(() => setSnackbar(""), 2500);
      return () => clearTimeout(timer);
    }
  }, [snackbar]);


  const handleSave = async () => {
    const expiryDays = expiry ? parseInt(expiry) : 365;

    if (isEdit && params.id) {
      const receipts = await receiptService.getAll();
      const index = receipts.findIndex((r) => r.id === params.id);

      if (index !== -1) {
        receipts[index] = {
          ...receipts[index],
          docType,
          docName,
          description: desc,
          startDate: startDate?.getTime(),
          endDate: endDate?.getTime(),
          expiresAt:
            receipts[index].createdAt + expiryDays * 24 * 60 * 60 * 1000,
        };
        await saveReceipts(receipts);
      }
    } else {
      await receiptService.save(imageUri, expiryDays, {
        docType,
        docName,
        description: desc,
        startDate: startDate?.getTime(),
        endDate: endDate?.getTime(),
        fileType: isPdf(imageUri) ? "pdf" : "image",
      });
    }

    router.replace("/(tabs)");
  };

  return (
    <>
      {snackbar ? (
        <View className="absolute top-24 left-4 right-4 z-50 bg-red-300 p-1 rounded-xl">
          <Text className="text-white font-medium text-center">{snackbar}</Text>
        </View>
      ) : null}
      <PageLayout
        title={isEdit ? "Edit Receipt Details" : "Add Receipt Details"}
      >
        <View className="flex-1 bg-white">
          {/* Description Header */}
          <View className="bg-white px-4 pt-3 pb-4">
            <Text className="text-gray-500">
              Fill in the details for your document. Optional fields help track
              duration and categorization.
            </Text>
          </View>

          {/* Scrollable Form + Button */}
          <KeyboardAwareScrollView
            className="flex-1 px-4"
            contentContainerStyle={{ paddingBottom: 40 }}
            extraScrollHeight={Platform.OS === "ios" ? 140 : 100}
            enableOnAndroid
            keyboardOpeningTime={0}
            showsVerticalScrollIndicator={false}
          >
            {/* Image Preview */}

            <View className="bg-white rounded-2xl shadow mb-6 p-4 items-center">
              {isPdf(imageUri) ? (
                <View className="h-48 w-full rounded-xl bg-gray-100 items-center justify-center">
                  <FileText size={48} color="#374151" />
                  <Text className="mt-2 text-gray-600 font-medium">
                    PDF Document
                  </Text>
                </View>
              ) : (
                <Image
                  source={{ uri: imageUri }}
                  className="h-48 w-full rounded-xl"
                  resizeMode="cover"
                />
              )}
            </View>

            {/* Form Card */}
            <View className="bg-white rounded-2xl shadow p-4 space-y-6 mb-6">
              {/* Document Type */}
              <View>
                <Text className="text-gray-700 mb-1 font-semibold">
                  Document Type
                </Text>
                <TextInput
                  className="bg-gray-50 p-3 rounded-xl border border-gray-300 mb-3"
                  value={docType}
                  placeholder="EMI, Warranty, Fee Receipt, Loan..."
                  onChangeText={setDocType}
                />
              </View>

              {/* Document Name */}
              <View>
                <Text className="text-gray-700 mb-1 font-semibold">
                  Document Name
                </Text>
                <TextInput
                  className="bg-gray-50 p-3 rounded-xl border border-gray-300 mb-3"
                  value={docName}
                  onChangeText={setDocName}
                  placeholder="e.g., Health Policy for Parents"
                />
              </View>

              {/* Start Date */}
              <View>
                <Text className="text-gray-700 mb-1 font-semibold">
                  Start Date (optional)
                </Text>
                <Pressable
                  onPress={() => setShowStartPicker(true)}
                  className="bg-gray-50 p-3 rounded-xl border border-gray-300 mb-3"
                >
                  <Text>
                    {startDate ? startDate.toDateString() : "Select Start Date"}
                  </Text>
                </Pressable>
                {showStartPicker && (
                  <DateTimePicker
                    value={startDate || new Date()}
                    mode="date"
                    display="calendar"
                    onChange={(_, date) => {
                      setShowStartPicker(false);
                      if (date) setStartDate(date);
                    }}
                  />
                )}
              </View>

              {/* End Date */}
              <View>
                <Text className="text-gray-700 mb-1 font-semibold">
                  End Date (optional)
                </Text>
                <Pressable
                  onPress={() => setShowEndPicker(true)}
                  className="bg-gray-50 p-3 rounded-xl border border-gray-300 mb-3"
                >
                  <Text>
                    {endDate ? endDate.toDateString() : "Select End Date"}
                  </Text>
                </Pressable>
                {showEndPicker && (
                  <DateTimePicker
                    value={endDate || new Date()}
                    mode="date"
                    display="calendar"
                    onChange={(_, date) => {
                      setShowEndPicker(false);
                      if (date) setEndDate(date);
                    }}
                  />
                )}
              </View>

              {/* Expiry */}
              <View>
                <Text className="text-gray-700 mb-1 font-semibold">
                  Expiry (optional in days)
                </Text>
                <TextInput
                  className="bg-gray-50 p-3 rounded-xl border border-gray-300 mb-3"
                  value={expiry}
                  onChangeText={setExpiry}
                  keyboardType="numeric"
                  placeholder="30"
                />
              </View>

              {/* Description */}
              <View>
                <Text className="text-gray-700 mb-1 font-semibold">
                  Description (optional)
                </Text>
                <TextInput
                  className="bg-gray-50 p-3 rounded-xl border border-gray-300 mb-3"
                  value={desc}
                  onChangeText={setDesc}
                  placeholder="Describe the document..."
                  multiline
                />
              </View>
            </View>

            {/* Save Button (NOT STICKY, KEYBOARD AWARE) */}
            <View className="mb-10">
              <PrimaryButton
                title={isEdit ? "Update Receipt" : "Save Receipt"}
                onPress={handleSave}
                disabled={!isFormValid}
                onDisabledPress={() =>
                  setSnackbar("Please fill all details to save or update")
                }
              />
            </View>
          </KeyboardAwareScrollView>
        </View>
      </PageLayout>
    </>
  );
}
