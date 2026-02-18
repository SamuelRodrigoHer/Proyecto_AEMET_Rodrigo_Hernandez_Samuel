import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import fetch from "node-fetch";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 3001;
const API_KEY = process.env.AEMET_API_KEY;

app.get("/", (req, res) => {
    res.send("Backend funcionando correctamente");
})

app.get("/api/tiempo/:codigo", async (req, res) => {
  const codigo = req.params.codigo;

  try {
    const url = `https://opendata.aemet.es/opendata/api/prediccion/especifica/municipio/diaria/${codigo}/?api_key=${API_KEY}`;

    const response = await fetch(url);
    const data = await response.json();

    if (!data.datos) {
      return res.status(404).json({ error: "No se encontraron datos" });
    }

    const datosResponse = await fetch(data.datos);
    const datosJSON = await datosResponse.json();

    res.json(datosJSON);
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ error: "Error al consultar AEMET" });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor backend en http://localhost:${PORT}`);
});
