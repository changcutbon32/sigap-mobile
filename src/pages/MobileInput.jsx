import React, { useState, useEffect } from "react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../services/firebase";
import { addLog } from "../services/logger";
import { saveOffline, syncOffline } from "../services/offlineSync";

function MobileInput() {
  const [form, setForm] = useState({
    kode: "",
    nama: "",
    lokasi: "",
    latitude: "",
    longitude: "",
    nextCheckDate: "", // field tambahan untuk jadwal inspeksi
  });

  // Handle perubahan input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Ambil lokasi otomatis via browser geolocation
  const getLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setForm({
            ...form,
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          });
          alert("Lokasi berhasil diambil!");
        },
        (error) => {
          alert("Gagal mendapatkan lokasi: " + error.message);
        }
      );
    } else {
      alert("Geolocation tidak didukung browser ini");
    }
  };

  // Submit data ke Firebase + offline + log
  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = { ...form, timestamp: new Date() };

    if (navigator.onLine) {
      // Online → simpan ke Firebase
      try {
        const docRef = await addDoc(collection(db, "aset"), data);
        await addLog("Tambah", `Aset: ${form.nama} (${docRef.id})`);
        alert("Data aset berhasil disimpan online!");
      } catch (err) {
        console.error("Error:", err);
        alert("Gagal menyimpan data online");
      }
    } else {
      // Offline → simpan sementara
      await saveOffline(data);
      alert(
        "Offline mode: data disimpan sementara dan akan otomatis sinkron saat online"
      );
    }

    // Reset form
    setForm({
      kode: "",
      nama: "",
      lokasi: "",
      latitude: "",
      longitude: "",
      nextCheckDate: "",
    });
  };

  // Auto-sync saat kembali online
  useEffect(() => {
    const handleOnline = async () => {
      console.log("Koneksi kembali online, mulai sinkronisasi...");
      await syncOffline();
    };
    window.addEventListener("online", handleOnline);

    return () => {
      window.removeEventListener("online", handleOnline);
    };
  }, []);

  return (
    <div className="p-4 max-w-md mx-auto">
      <h1 className="text-xl font-bold mb-4">Input Aset</h1>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="text"
          name="kode"
          placeholder="Kode Aset"
          value={form.kode}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />
        <input
          type="text"
          name="nama"
          placeholder="Nama Aset"
          value={form.nama}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />
        <input
          type="text"
          name="lokasi"
          placeholder="Lokasi Aset"
          value={form.lokasi}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />
        <input
          type="date"
          name="nextCheckDate"
          value={form.nextCheckDate}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />

        {/* Tombol ambil lokasi */}
        <button
          type="button"
          onClick={getLocation}
          className="w-full bg-gray-500 text-white py-2 rounded"
        >
          Ambil Lokasi
        </button>

        {/* Tombol submit */}
        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 rounded"
        >
          Simpan
        </button>
      </form>
    </div>
  );
}

export default MobileInput;