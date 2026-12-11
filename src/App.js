
import './App.css';
import {BrowserRouter, Route, Routes} from 'react-router-dom';
import { Home } from './Pages/Home/Home';
import { Usuarios } from './Pages/Usuarios/Usuarios';
import { NovoUsuario } from './Pages/NovoUsuario/NovoUsuario';
import { EditarUsuario } from './Pages/EditarUsuario/EditarUsuario';
import { Tarefas } from './Pages/Tarefas/Tarefas';
import { NovaTarefa} from './Pages/NovaTarefa/NovaTarefa';
import { EditarTarefa } from './Pages/EditarTarefa/EditarTarefa';
import { Projetos } from './Pages/Projetos/Projetos';
import { NovoProjeto } from './Pages/NovoProjeto/NovoProjeto';
import { EditarProjeto } from './Pages/EditarProjeto/EditarProjeto';
import Historia from './Pages/Historias/Historia';
import NovaHistoria from './Pages/NovaHistoria/NovaHistoria';
import { EditarHistoria } from './Pages/EditarHistoria/EditarHistoria';
import Login from './Pages/Login/Login';
import RouteLogin from './Pages/Login/RouteLogin';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/Login' element={<Login />} />
        <Route path='/' element={<Home />} />
        <Route path='/usuarios' element={<RouteLogin><Usuarios /></RouteLogin>} />
        <Route path='/usuario/novo' element={<RouteLogin><NovoUsuario /></RouteLogin>}/>
        <Route path='/usuario/editar' element={<RouteLogin><EditarUsuario /></RouteLogin>}/>
        <Route path='/tarefas' element={<RouteLogin><Tarefas /></RouteLogin>} />
        <Route path='/tarefa/nova' element={<RouteLogin><NovaTarefa /></RouteLogin>} />
        <Route path='/tarefa/editar' element={<RouteLogin><EditarTarefa /></RouteLogin>} />
        <Route path='/projetos' element={<RouteLogin><Projetos /></RouteLogin>} />
        <Route path='/projeto/novo' element={<RouteLogin><NovoProjeto /></RouteLogin>} />
        <Route path='/projeto/editar' element={<RouteLogin><EditarProjeto /></RouteLogin>} />
        <Route path='/historias' element={<RouteLogin><Historia /></RouteLogin>} />
        <Route path='/historia/novo' element={<RouteLogin><NovaHistoria /></RouteLogin>} />
        <Route path='/historia/editar' element={<RouteLogin><EditarHistoria /></RouteLogin>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
