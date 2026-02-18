import { useState } from "react";
import Buscador from "./contents/Buscador";

function App() {
  const [tiempo, setTiempo] = useState(null);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");

  const buscarTiempo = async (codigo) => {
    setCargando(true);
    setError("");
    setTiempo(null);

    try {
      const res = await fetch(`http://localhost:3001/api/tiempo/${codigo}`);
      const data = await res.json();

      if (data.error) {
        setError(data.error);
      } else {
        setTiempo(data[0]);
      }
    } catch (e) {
      setError("Error al conectar con el servidor");
    }

    setCargando(false);
  };

  // Buscar el primer estado del cielo con descripción válida
  const obtenerEstadoCielo = () => {
    if (!tiempo) return "Sin datos";

    const estados = tiempo.prediccion.dia[0].estadoCielo;
    const estadoValido = estados.find(
      (e) => e.descripcion && e.descripcion.trim() !== ""
    );

    return estadoValido ? estadoValido.descripcion : "Sin datos";
  };

  // Iconos según el estado del cielo
  const iconosCielo = {
    "Despejado": "☀️",
    "Poco nuboso": "🌤️",
    "Intervalos nubosos": "⛅",
    "Nuboso": "☁️",
    "Muy nuboso": "☁️",
    "Cubierto": "🌥️",
    "Lluvia": "🌧️",
    "Chubascos": "🌦️",
    "Tormenta": "⛈️",
    "Sin datos": "❓"
  };

  const obtenerIcono = (estado) => {
    return iconosCielo[estado] || "❓";
  };

  // Cambiar clase del body según el estado del cielo
  document.body.className = obtenerEstadoCielo()
    .toLowerCase()
    .replace(" ", "-");

  return (
    <div className="container">
      <h1>El Tiempo</h1>

      <Buscador onBuscar={buscarTiempo} />

      {cargando && <p className="loading">Cargando datos...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {tiempo && (
        <div className="resultado">
          <h2>{tiempo.nombre} ({tiempo.provincia})</h2>

          <p>Fecha: {tiempo.prediccion.dia[0].fecha}</p>

          <p className="estado-cielo">
            {obtenerIcono(obtenerEstadoCielo())} {obtenerEstadoCielo()}
          </p>

          <p>Temperatura máxima: {tiempo.prediccion.dia[0].temperatura.maxima}°C</p>
          <p>Temperatura mínima: {tiempo.prediccion.dia[0].temperatura.minima}°C</p>

          <p>Probabilidad de precipitación: {tiempo.prediccion.dia[0].probPrecipitacion[0].value}%</p>
        </div>
      )}
    </div>
  );
}

export default App;