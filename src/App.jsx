import Saludo from './Componentes/Saludo';
import Listado from './Componentes/Listado';
import datos from './Datos/datos';

const App = () => {
  return(
    <>
    <Saludo nombre="Jennifer" edad={20} />
    <Saludo nombre="Ailin" edad={20} />
    <Listado datos={datos}/>
    </>
  );
};
export default App;