import { Modal, View, Text, Pressable } from "react-native";

type Props = {
  visible: boolean;
  onCancel: () => void;
  onConfirm: () => void;
};

export function DeleteReceiptModal({ visible, onCancel, onConfirm }: Props) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onCancel}
      statusBarTranslucent 
    >
      {/* FULL SCREEN WRAPPER */}
      <View className="flex-1 justify-end">
        {/* OVERLAY (FULL SCREEN EXCEPT SHEET) */}
        <Pressable
          className="absolute inset-0 bg-black/50"
          onPress={onCancel}
        />

        {/* BOTTOM SHEET */}
        <View className="bg-white p-5 rounded-t-2xl">
          <Text className="text-lg font-semibold mb-2">Delete receipt?</Text>

          <Text className="text-gray-600 mb-5">
            This receipt will be permanently deleted and cannot be recovered.
          </Text>

          <View className="flex-row gap-3">
            <Pressable
              onPress={onCancel}
              className="flex-1 bg-gray-200 py-3 rounded-xl items-center"
            >
              <Text>Cancel</Text>
            </Pressable>

            <Pressable
              onPress={onConfirm}
              className="flex-1 bg-red-500 py-3 rounded-xl items-center"
            >
              <Text className="text-white font-semibold">Delete</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}
