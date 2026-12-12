import { useState } from "react";
import RecetaForm from "./RecetaForm";
import AvisoConflicto from "./AvisoConflicto";
import { actualizarReceta } from "../services/api";

// Edita una receta reutilizando RecetaForm. Aquí vive el control de concurrencia:
// se envía la version que se recibió al cargar la receta.
function RecetaEditar({ receta, onGuardado, onCancelar, onRecargar }) {
const [conflicto, setConflicto] = useState(null);

async function guardar(datos) {
    try {
    await actualizarReceta(receta.id, { ...datos, version: receta.version });
    onGuardado();
    } catch (err) {
    if (err.status === 409) {
        // Otra persona modificó la receta: se avisa en vez de pisar sus cambios
        setConflicto(err.message);
        return;
    }
      throw err; // cualquier otro error lo muestra el formulario
    }
}

if (conflicto) {
    return <AvisoConflicto mensaje={conflicto} onRecargar={onRecargar} />;
}

return (
    <RecetaForm recetaInicial={receta} onGuardar={guardar} onCancelar={onCancelar} />
);
}

export default RecetaEditar;