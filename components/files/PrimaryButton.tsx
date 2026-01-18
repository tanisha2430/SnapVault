import { Pressable, Text } from "react-native";

type Props = {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  onDisabledPress?: () => void;
};

export function PrimaryButton({
  title,
  onPress,
  disabled = false,
  onDisabledPress,
}: Props) {
  const handlePress = () => {
    if (disabled) {
      onDisabledPress?.();
      return;
    }
    onPress();
  };

  return (
    <Pressable
      onPress={handlePress}
      className={`py-4 rounded-2xl items-center ${
        disabled ? "bg-gray-400" : "bg-black"
      }`}
      style={{ opacity: disabled ? 0.6 : 1 }}
    >
      <Text
        className={`font-semibold ${disabled ? "text-gray-700" : "text-white"}`}
      >
        {title}
      </Text>
    </Pressable>
  );
}
