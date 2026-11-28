import { useState } from "react";

function ConfirmarEliminar({ receta, onConfirmar, onCancelar }) {
const [eliminando, setEliminando] = useState(false);
const [error, setError] = useState("");

async function confirmar() {
    setEliminando(true);
    setError("");
    try {
    await onConfirmar();
    } catch (err) {
    setError(err.message);
    setEliminando(false);
    }
}

return (
    <div className="panel" role="alertdialog">
    <p>
        ¿Eliminar la receta "{receta.nombre}"? Esta acción no se puede deshacer.
    </p>
    {error && <p className="error-form">{error}</p>}
    <button onClick={confirmar} disabled={eliminando}>
        {eliminando ? "Eliminando..." : "Sí, eliminar"}
    </button>
    <button className="boton-claro" onClick={onCancelar} disabled={eliminando}>
        Cancelar
    </button>
    </div>
);
}

export default ConfirmarEliminar;