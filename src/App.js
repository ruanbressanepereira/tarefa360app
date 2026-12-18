import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Home } from './Pages/Home/Home';
import Login from './Pages/Login/Login'
import RouteLogin from './Pages/Login/RouteLogin';
import { Sprints } from './Pages/Sprints/ListarSprints/Sprints'
import { NovaSprint } from './Pages/Sprints/NovaSprints/NovaSprint';
import { EditarSprints } from './Pages/Sprints/EditarSprints/EditarSprints';
import { Usuarios } from './Pages/Usuarios/ListarUsuarios/Usuarios';
import { NovoUsuario } from './Pages/Usuarios/NovoUsuario/NovoUsuario';
import { EditarUsuario } from './Pages/Usuarios/EditarUsuario/EditarUsuario';
import { Tarefas } from './Pages/Tarefas/ListarTarefas/Tarefas';
import { NovaTarefa } from './Pages/Tarefas/NovaTarefa/NovaTarefa';
import { EditarTarefa } from './Pages/Tarefas/EditarTarefa/EditarTarefa';
import { Projetos } from './Pages/Projetos/ListarProjetos/Projetos';
import { NovoProjeto } from './Pages/Projetos/NovoProjeto/NovoProjeto';
import { EditarProjeto } from './Pages/Projetos/EditarProjeto/EditarProjeto';
import Historia from './Pages/Historias/ListarHistorias/Historia';
import NovaHistoria from './Pages/Historias/NovaHistoria/NovaHistoria';
import { EditarHistoria } from './Pages/Historias/EditarHistoria/EditarHistoria';
import Esqueciasenha from './Pages/Esqueciasenha/Esqueciasenha';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/Login/Esqueciasenha' element={<Esqueciasenha />} />
        <Route path='/Login' element={<Login />} />
        <Route path='/' element={<Home />} />
        <Route path='/usuarios' element={<RouteLogin><Usuarios /></RouteLogin>} />
        <Route path='/usuario/novo' element={<RouteLogin><NovoUsuario /></RouteLogin>} />
        <Route path='/usuario/editar' element={<RouteLogin><EditarUsuario /></RouteLogin>} />
        <Route path='/tarefas' element={<RouteLogin><Tarefas /></RouteLogin>} />
        <Route path='/tarefa/nova' element={<RouteLogin><NovaTarefa /></RouteLogin>} />
        <Route path='/tarefa/editar' element={<RouteLogin><EditarTarefa /></RouteLogin>} />
        <Route path='/projetos' element={<RouteLogin><Projetos /></RouteLogin>} />
        <Route path='/projeto/novo' element={<RouteLogin><NovoProjeto /></RouteLogin>} />
        <Route path='/projeto/editar' element={<RouteLogin><EditarProjeto /></RouteLogin>} />
        <Route path='/historias' element={<RouteLogin><Historia /></RouteLogin>} />
        <Route path='/historia/novo' element={<RouteLogin><NovaHistoria /></RouteLogin>} />
        <Route path='/historia/editar' element={<RouteLogin><EditarHistoria /></RouteLogin>} />
        <Route path='/sprints' element={<RouteLogin><Sprints /></RouteLogin>} />
        <Route path='/sprints/nova' element={<RouteLogin><NovaSprint /></RouteLogin>} />
        <Route path='/sprint/editar' element={<RouteLogin><EditarSprints /></RouteLogin>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
