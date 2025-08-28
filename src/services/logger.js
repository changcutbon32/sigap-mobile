import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "./firebase";

export const addLog = async (action, target) => {
  try {
    await addDoc(collection(db, "logs"), {
      action,
      target,
      timestamp: serverTimestamp(),
    });
  } catch (err) {
    console.error("Gagal menulis log:", err);
  }
};
