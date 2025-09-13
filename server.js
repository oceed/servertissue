const express = require("express");
const app = express();
const port = 3000;

// Endpoint untuk menerima data dari alat
app.get("/api/tissue", (req, res) => {
  const { level, distance, status } = req.query;

  console.log("📡 Data diterima dari alat:");
  console.log("Level   :", level + "%");
  console.log("Distance:", distance + " cm");
  console.log("Status  :", status);

  // Respon ke alat agar tidak error
  res.json({
    message: "✅ Data berhasil diterima",
    data: { level, distance, status },
  });
});

// Jalankan server
app.listen(port, () => {
  console.log(`🚀 Server berjalan di http://localhost:${port}`);
});
