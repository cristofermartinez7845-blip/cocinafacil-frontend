import { useState } from "react";
import Navbar from "./components/Navbar";
import RecetaForm from "./components/RecetaForm";
import RecetaEditar from "./components/RecetaEditar";
import RecetaDetalle from "./components/RecetaDetalle";
import ConfirmarEliminar from "./components/ConfirmarEliminar";
import CategoriaFiltro from "./components/CategoriaFiltro";
import RecetaList from "./components/RecetaList";
import { useFetch } from "./hooks/useFetch";
import { crearReceta, eliminarReceta } from "./services/api";
import "./App.css";

function App() {
  const [categoria, setCategoria] = useState("");
  const [verId, setVerId] = useState(null); // id de la receta que se está viendo
  const [recetaEditando, setRecetaEditando] = useState(null); // receta en edición
  const [recetaEliminando, setRecetaEliminando] = useState(null); // receta por borrar

  const { datos: recetas, cargando, error, recargar } = useFetch("recetas");

  async function guardarReceta(datos) {
    await crearReceta(datos); // POST /api/recetas/
    recargar();
  }

  // Se usa al guardar una edición y también al pulsar "Recargar datos" tras un 409
  function terminarEdicion() {
    setRecetaEditando(null);
    recargar();
  }

  async function confirmarEliminar() {
    await eliminarReceta(recetaEliminando.id); // DELETE /api/recetas/<id>/
    if (verId === recetaEliminando.id) setVerId(null);
    setRecetaEliminando(null);
    recargar();
  }

  return (
    <div>
      <Navbar />
      {recetaEditando ? (
        <RecetaEditar
          key={recetaEditando.id}
          receta={recetaEditando}
          onGuardado={terminarEdicion}
          onCancelar={() => setRecetaEditando(null)}
          onRecargar={terminarEdicion}
        />
      ) : (
        <RecetaForm onGuardar={guardarReceta} />
      )}
      {verId !== null && <RecetaDetalle id={verId} onCerrar={() => setVerId(null)} />}
      {recetaEliminando && (
        <ConfirmarEliminar
          receta={recetaEliminando}
          onConfirmar={confirmarEliminar}
          onCancelar={() => setRecetaEliminando(null)}
        />
      )}
      <h2>Recetas</h2>
      <CategoriaFiltro value={categoria} onChange={setCategoria} />
      <RecetaList
        recetas={recetas}
        cargando={cargando}
        error={error}
        categoriaFiltro={categoria}
        onVer={setVerId}
        onEditar={setRecetaEditando}
        onEliminar={setRecetaEliminando}
      />
    </div>
  );
}

export default App;