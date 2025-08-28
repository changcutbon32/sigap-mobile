import React from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

function AsetMap({ aset }) {
  return (
    <MapContainer center={[-6.200000, 106.816666]} zoom={12} className="h-96 w-full">
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="&copy; OpenStreetMap contributors"
      />
      {aset.map((item) => (
        item.latitude && item.longitude && (
          <Marker
            key={item.id}
            position={[item.latitude, item.longitude]}
          >
            <Popup>
              <strong>{item.nama}</strong><br />
              Kode: {item.kode}<br />
              Lokasi: {item.lokasi}
            </Popup>
          </Marker>
        )
      ))}
    </MapContainer>
  );
}

export default AsetMap;
