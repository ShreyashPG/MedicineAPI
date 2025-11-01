const express = require("express");
const cors = require("cors");
const medicines = require("./data/medicine");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// ✅ Root Route
app.get("/", (req, res) => {
  res.send({
    message: "Welcome to the Alternative Medicine API",
    routes: [
      "/api/medicines",
      "/api/medicine/:name",
      "/api/disease/:diseaseName"
    ]
  });
});

// ✅ Get all medicines
app.get("/api/medicines", (req, res) => {
  res.json(medicines);
});

// ✅ Get alternatives by medicine name
app.get("/api/medicine/:name", (req, res) => {
  const name = req.params.name.toLowerCase();
  const medicine = medicines.find(m => m.name.toLowerCase() === name);

  if (!medicine) {
    return res.status(404).json({ message: "Medicine not found" });
  }

  res.json({
    medicine: medicine.name,
    disease: medicine.disease,
    alternatives: medicine.alternatives
  });
});

// ✅ Get medicines related to a disease
app.get("/api/disease/:diseaseName", (req, res) => {
  const diseaseName = req.params.diseaseName.toLowerCase();

  const results = medicines.filter(m =>
    m.disease.toLowerCase().includes(diseaseName)
  );

  if (results.length === 0) {
    return res.status(404).json({ message: "No medicines found for this disease" });
  }

  res.json(results);
});

// ✅ Start Server
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
