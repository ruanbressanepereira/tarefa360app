
import './App.css';
import {BrowserRouter, Route, Routes} from 'react-router-dom';
import { Home } from './Pages/Home/Home';
import { Usuarios } from './Pages/Usuarios/Usuarios';
import { NovoUsuario } from './Pages/NovoUsuario/NovoUsuario';
import { EditarUsuario } from './Pages/EditarUsuario/EditarUsuario';
import { Tarefas } from './Pages/Tarefas/Tarefas';
import { NovaTarefa} from './Pages/NovaTarefa/NovaTarefa';
import { EditarTarefa } from './Pages/EditarTarefa/EditarTarefa';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/usuarios' element={<Usuarios />} />
        <Route path='/usuario/novo' element={<NovoUsuario />}/>
        <Route path='/usuario/editar' element={<EditarUsuario />}/>
        <Route path='/tarefas' element={<Tarefas />} />
        <Route path='/tarefa/nova' element={<NovaTarefa />} />
        <Route path='/tarefa/editar' element={<EditarTarefa />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
