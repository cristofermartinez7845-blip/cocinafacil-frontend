import { useFetch } from "../hooks/useFetch";
import { formatearTiempo } from "../utils/formato";

// Muestra una receta completa. Pide GET /api/recetas/<id>/ (ver detalle).
function RecetaDetalle({ id, onCerrar }) {
const { datos: receta, cargando, error } = useFetch(`recetas/${id}`);

if (cargando) return <p>Cargando receta...</p>;
if (error) {
    return (
    <div className="panel">
        <p className="error-form">Error: {error}</p>
        <button onClick={onCerrar}>Cerrar</button>
    </div>
    );
}

return (
    <section className="panel">
    <h2>{receta.nombre}</h2>
    <p>
        {receta.categoria_nombre} · {formatearTiempo(receta.tiempo_preparacion)} ·{" "}
        {receta.porciones} porciones
    </p>
    {receta.descripcion && <p>{receta.descripcion}</p>}
    <h3>Ingredientes</h3>
    {receta.ingredientes.length === 0 ? (
        <p>Esta receta no tiene ingredientes.</p>
    ) : (
        <ul>
        {receta.ingredientes.map((i) => (
            <li key={i.id}>
            {Number(i.cantidad)} {i.unidad} de {i.ingrediente_nombre}
            </li>
        ))}
        </ul>
    )}
    <h3>Instrucciones</h3>
    <p className="texto-instrucciones">{receta.instrucciones}</p>
    <button onClick={onCerrar}>Cerrar</button>
    </section>
);
}

export default RecetaDetalle;