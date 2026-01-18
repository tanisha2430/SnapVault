import { useCallback, useEffect, useState } from "react";
import { Receipt } from "@/types/receipt";
import { receiptService } from "@/services/receiptService";
import { useFocusEffect } from "expo-router";

export const useReceipts = () => {
  const [receipts, setReceipts] = useState<Receipt[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = async () => {
    setLoading(true);
    const data = await receiptService.getAll();
    setReceipts(data);
    setLoading(false);
  };
  

 
useFocusEffect(
  useCallback(() => {
    refresh();
  }, [])
);

  return { receipts, loading, refresh };
};
