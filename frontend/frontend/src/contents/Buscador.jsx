import { useState } from "react";

//Recibimos la función onBuscar desde App.jsx
function Buscador({ onBuscar }) {
    //Estado donde guardaremos lo que escribe el ususario
    const [codigo, setCodigo] = useState("");

    //Evita que el formulario recargue la página al enviar
    const handleSubmit = (e) => {
        e.preventDefault();
        if (!codigo.trim()) return;
        onBuscar(codigo);
    };

    return (
        //Ejecuta al pulsar enter o el boton
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Código de municipio (ej: 30030)"
                value={codigo}
                //Cada vez que el usuario escribe, actualizamos el estado.
                onChange={(e) => setCodigo(e.target.value)}
            />
            <button type="submit">Buscar</button>
        </form>
    );
}

export default Buscador;