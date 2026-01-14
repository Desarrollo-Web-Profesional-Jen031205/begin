import datos from "../Datos/datos";

function Listado() {
  return (
    <>
      <h2>Listado de Personas</h2>
      <ul>
        {datos.map(persona => (
          <li key={persona.id}>
            {persona.nombre} - {persona.edad}
          </li>
        ))}
      </ul>
    </>
  );
}

export default Listado;
