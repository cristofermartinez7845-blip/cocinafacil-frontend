// Se muestra cuando la API responde 409: otra persona guardó la receta antes.
function AvisoConflicto({ mensaje, onRecargar }) {
return (
    <div className="panel aviso-conflicto" role="alert">
    <strong>Conflicto de edición</strong>
    <p>{mensaje}</p>
    <button onClick={onRecargar}>Recargar datos</button>
    </div>
);
}

export default AvisoConflicto;