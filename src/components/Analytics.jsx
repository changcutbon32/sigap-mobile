import React from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

function Analytics({ aset }) {
  // Hitung jumlah aset per lokasi
  const lokasiCount = {};
  aset.forEach((item) => {
    lokasiCount[item.lokasi] = (lokasiCount[item.lokasi] || 0) + 1;
  });

  const data = Object.keys(lokasiCount).map((lokasi) => ({
    lokasi,
    jumlah: lokasiCount[lokasi],
  }));

  return (
    <div className="p-4">
      <h2 className="text-lg font-bold mb-2">📊 Statistik Aset per Lokasi</h2>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <XAxis dataKey="lokasi" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="jumlah" fill="#4f46e5" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default Analytics;
