import { useEffect } from "react";
import { cleanupExpiredReceipts } from "@/services/storage/cleanup";

export const useCleanup = () => {
  useEffect(() => {
    cleanupExpiredReceipts();
  }, []);
};
