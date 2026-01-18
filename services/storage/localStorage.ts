import AsyncStorage from "@react-native-async-storage/async-storage";
import { Receipt } from "@/types/receipt";

const KEY = "RECEIPTS_METADATA";

export const saveReceipts = async (receipts: Receipt[]) => {
  await AsyncStorage.setItem(KEY, JSON.stringify(receipts));
};

export const loadReceipts = async (): Promise<Receipt[]> => {
  const data = await AsyncStorage.getItem(KEY);
  return data ? JSON.parse(data) : [];
};
