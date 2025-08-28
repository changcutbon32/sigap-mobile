import localforage from "localforage";
import { collection, addDoc } from "firebase/firestore";
import { db } from "./firebase";

const OFFLINE_KEY = "offline-aset";

export const saveOffline = async (data) => {
  const current = (await localforage.getItem(OFFLINE_KEY)) || [];
  current.push(data);
  await localforage.setItem(OFFLINE_KEY, current);
};

export const syncOffline = async () => {
  const offlineData = (await localforage.getItem(OFFLINE_KEY)) || [];
  for (const item of offlineData) {
    try {
      await addDoc(collection(db, "aset"), item);
    } catch (err) {
      console.error("Gagal sync:", err);
    }
  }
  await localforage.removeItem(OFFLINE_KEY);
};
