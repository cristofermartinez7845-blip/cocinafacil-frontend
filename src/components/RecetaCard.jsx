import { formatearTiempo } from "../utils/formato";

function RecetaCard({ receta, onVer, onEditar, onEliminar }) {
return (
    <div className="receta-card">
    <h3>{receta.nombre}</h3>
    <p>
        {formatearTiempo(receta.tiempo_preparacion)} · {receta.porciones} porciones
    </p>
    <div className="receta-acciones">
        <button onClick={() => onVer(receta.id)}>Ver</button>
        <button onClick={() => onEditar(receta)}>Editar</button>
        <button className="boton-peligro" onClick={() => onEliminar(receta)}>
        Eliminar
        </button>
    </div>
    </div>
);
}

export default RecetaCard;