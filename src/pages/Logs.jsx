import React, { useEffect, useState } from "react";
import { collection, getDocs, orderBy, query } from "firebase/firestore";
import { db } from "../services/firebase";

function Logs() {
  const [logs, setLogs] = useState([]);

  const fetchLogs = async () => {
    const q = query(collection(db, "logs"), orderBy("timestamp", "desc"));
    const querySnapshot = await getDocs(q);
    const data = querySnapshot.docs.map((d) => ({
      id: d.id,
      ...d.data(),
    }));
    setLogs(data);
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  return (
    <div className="p-4 max-w-lg mx-auto">
      <h1 className="text-xl font-bold mb-4">📜 Audit Trail</h1>
      <ul className="space-y-3">
        {logs.map((log) => (
          <li key={log.id} className="p-3 border rounded">
            <p>
              <span className="font-semibold">{log.action}</span> →{" "}
              {log.target}
            </p>
            <p className="text-sm text-gray-600">
              {log.timestamp?.toDate().toLocaleString()}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Logs;
