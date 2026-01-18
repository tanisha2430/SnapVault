
// import { Platform } from "react-native";
// import * as FileSystem from "expo-file-system/legacy";
// import * as IntentLauncher from "expo-intent-launcher";
// import * as Linking from "expo-linking";

// export const openFileSafely = async (uri: string) => {
//   try {
//     if (Platform.OS === "android") {
//       // Convert file:// → content://
//       const contentUri = await FileSystem.getContentUriAsync(uri);

//       await IntentLauncher.startActivityAsync("android.intent.action.VIEW", {
//         data: contentUri,
//         flags: 1, // FLAG_GRANT_READ_URI_PERMISSION
//         type: "application/pdf",
//       });
//     } else {
//       // iOS works fine
//       await Linking.openURL(uri);
//     }
//   } catch (error) {
//     console.error("Failed to open PDF:", error);
//   }
// };



import { Platform } from "react-native";
import * as FileSystem from "expo-file-system/legacy";
import * as IntentLauncher from "expo-intent-launcher";
import * as Linking from "expo-linking";

export const openFileSafely = async (uri: string) => {
  try {
    if (Platform.OS === "android") {
      // 1️⃣ Copy to cache (IMPORTANT)
      const cacheUri = FileSystem.cacheDirectory + `temp_${Date.now()}.pdf`;

      await FileSystem.copyAsync({
        from: uri,
        to: cacheUri,
      });

      // 2️⃣ Convert to content:// URI
      const contentUri = await FileSystem.getContentUriAsync(cacheUri);

      // 3️⃣ Open with correct MIME
      await IntentLauncher.startActivityAsync("android.intent.action.VIEW", {
        data: contentUri,
        type: "application/pdf",
        flags: 1, // FLAG_GRANT_READ_URI_PERMISSION
      });
    } else {
      await Linking.openURL(uri);
    }
  } catch (error) {
    console.error("PDF open failed:", error);
  }
};
