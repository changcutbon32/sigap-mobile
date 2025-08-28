import React, { useEffect, useState } from "react";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import { db } from "../services/firebase";
import { detectAnomalies } from "../utils/anomaly";
import Analytics from "../components/Analytics";
import AsetMap from "../components/AsetMap";
import { addLog } from "../services/logger";
import { notify } from "../services/notification";

function Dashboard() {
  const [aset, setAset] = useState([]);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("nama"); // default sorting by nama
  const [anomalies, setAnomalies] = useState([]);

  // Ambil data dari Firebase
  const fetchData = async () => {
    const querySnapshot = await getDocs(collection(db, "aset"));
    const data = querySnapshot.docs.map((d) => ({
      id: d.id,
      ...d.data(),
    }));
    setAset(data);

    // Jalankan deteksi anomali
    const detected = detectAnomalies(data);
    setAnomalies(detected);

    // Reminder jadwal inspeksi
    const today = new Date();
    data.forEach((item) => {
      if (item.nextCheckDate && new Date(item.nextCheckDate) <= today) {
        notify(`Aset ${item.nama} perlu dicek hari ini!`, "info");
      }
    });
  };

  // Hapus data
  const handleDelete = async (id) => {
    const asetTerhapus = aset.find((item) => item.id === id);
    await deleteDoc(doc(db, "aset", id));
    await addLog("Hapus", `Aset: ${asetTerhapus?.nama} (${id})`);
    notify(`Aset ${asetTerhapus?.nama} berhasil dihapus`, "success");
    fetchData(); // refresh data setelah hapus
  };

  // Fetch data awal
  useEffect(() => {
    fetchData();
  }, []);

  // Notifikasi untuk anomali
  useEffect(() => {
    anomalies.forEach((anom) => {
      notify(anom.message, "warning");
    });
  }, [anomalies]);

  // Filter & sort data untuk ditampilkan
  const filtered = aset
    .filter(
      (item) =>
        item.nama.toLowerCase().includes(search.toLowerCase()) ||
        item.kode.toLowerCase().includes(search.toLowerCase()) ||
        item.lokasi.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === "nama") return a.nama.localeCompare(b.nama);
      if (sortBy === "kode") return a.kode.localeCompare(b.kode);
      if (sortBy === "lokasi") return a.lokasi.localeCompare(b.lokasi);
      return 0;
    });

  // Hitung aset kritis untuk badge
  const kritisCount = aset.filter((item) => item.isCritical).length;

  return (
    <div className="p-4 max-w-3xl mx-auto">
      <h1 className="text-xl font-bold mb-4">📋 Dashboard Aset</h1>

      {/* Badge Aset Kritis */}
      <p className="text-red-600 font-bold mb-4">⚠️ Aset Kritis: {kritisCount}</p>

      {/* Search & Sorting */}
      <input
        type="text"
        placeholder="Cari aset..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full p-2 border rounded mb-3"
      />
      <select
        value={sortBy}
        onChange={(e) => setSortBy(e.target.value)}
        className="w-full p-2 border rounded mb-3"
      >
        <option value="nama">Urutkan berdasarkan Nama</option>
        <option value="kode">Urutkan berdasarkan Kode</option>
        <option value="lokasi">Urutkan berdasarkan Lokasi</option>
      </select>

      {/* Daftar Aset */}
      {filtered.length === 0 ? (
        <p className="text-gray-500">Belum ada data aset.</p>
      ) : (
        <ul className="space-y-3 mb-6">
          {filtered.map((item) => (
            <li
              key={item.id}
              className="p-3 border rounded flex justify-between items-center"
            >
              <div>
                <p className="font-semibold">{item.nama}</p>
                <p className="text-sm text-gray-600">
                  Kode: {item.kode} | Lokasi: {item.lokasi}
                </p>
                {item.latitude && item.longitude && (
                  <p className="text-sm text-gray-500">
                    Lat: {item.latitude}, Lng: {item.longitude}
                  </p>
                )}
                {item.nextCheckDate && (
                  <p className="text-sm text-red-600">
                    Jadwal Cek: {new Date(item.nextCheckDate).toLocaleDateString()}
                  </p>
                )}
              </div>
              <button
                onClick={() => handleDelete(item.id)}
                className="bg-red-500 text-white px-3 py-1 rounded"
              >
                Hapus
              </button>
            </li>
          ))}
        </ul>
      )}

      {/* Anomali */}
      <div className="mb-6">
        <h2 className="text-lg font-bold mb-2">⚠️ Anomali Terdeteksi</h2>
        {anomalies.length === 0 ? (
          <p className="text-green-600">Tidak ada anomali ditemukan</p>
        ) : (
          <ul className="space-y-2">
            {anomalies.map((anom, idx) => (
              <li key={idx} className="p-2 border rounded bg-yellow-50">
                <strong>{anom.type}</strong>: {anom.message}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Analytics */}
      <div className="mt-6">
        <Analytics aset={aset} />
      </div>

      {/* Peta Aset */}
      <div className="mt-6">
        <h2 className="text-lg font-bold mb-2">🗺️ Peta Aset</h2>
        <AsetMap aset={aset} />
      </div>
    </div>
  );
}

export default Dashboard;