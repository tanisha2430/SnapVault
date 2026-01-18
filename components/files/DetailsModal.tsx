import { View, Text, Pressable, Modal, ScrollView } from "react-native";
import { ReactNode } from "react";
import { X } from "lucide-react-native";

type BottomSheetModalProps = {
  visible: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: ReactNode;
  footer?: ReactNode;
};

export const BottomSheetModal = ({
  visible,
  onClose,
  title,
  subtitle,
  children,
  footer,
}: BottomSheetModalProps) => {
  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <View className="flex-1 justify-end">
        {/* Overlay */}
        <Pressable className="absolute inset-0 bg-black/40" onPress={onClose} />

        {/* Bottom Sheet */}
        <View className="bg-white rounded-t-2xl px-6 pt-3 pb-6 max-h-[85%] overflow-hidden">
          {/* Drag Indicator */}
          <View className="w-10 h-1 bg-white rounded-full self-center mb-4" />

          {/* Header */}
          <View className="flex-row justify-between items-start mb-4">
            <View className="flex-1 pr-4">
              <Text
                className="text-xl font-bold text-gray-900"
                numberOfLines={2}
              >
                {title}
              </Text>

              {subtitle && (
                <Text className="text-sm text-gray-500 mt-1">{subtitle}</Text>
              )}
            </View>

            <Pressable
              className="p-2 bg-gray-100 rounded-full"
              onPress={onClose}
            >
              <X size={20} color="#374151" />
            </Pressable>
          </View>

          {/* Divider */}
          <View className="h-px bg-gray-200 mb-4" />

          {/* Content */}
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 24 }}
          >
            {children}
          </ScrollView>

          {/* Footer */}
          {footer && <View className="mt-4">{footer}</View>}
        </View>
      </View>
    </Modal>
  );
};
