export const detectAnomalies = (data) => {
  const anomalies = [];

  // 1. Duplikat kode
  const kodeSet = new Set();
  data.forEach((item) => {
    if (kodeSet.has(item.kode)) {
      anomalies.push({
        type: "Duplikat Kode",
        message: `Kode aset duplikat: ${item.kode} (${item.nama})`,
      });
    }
    kodeSet.add(item.kode);
  });

  // 2. Field kosong
  data.forEach((item) => {
    if (!item.nama || !item.lokasi) {
      anomalies.push({
        type: "Data Tidak Lengkap",
        message: `Aset dengan kode ${item.kode} punya field kosong`,
      });
    }
  });

  // 3. Lokasi tidak valid (misal hanya boleh Gudang A, Gudang B)
  const validLokasi = ["Gudang A", "Gudang B", "Kantor Pusat"];
  data.forEach((item) => {
    if (!validLokasi.includes(item.lokasi)) {
      anomalies.push({
        type: "Lokasi Tidak Valid",
        message: `Lokasi aset ${item.nama} (${item.kode}) tidak dikenal: ${item.lokasi}`,
      });
    }
  });

  return anomalies;
};
