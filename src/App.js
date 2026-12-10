import './App.css';
import {BrowserRouter, Route, Routes} from 'react-router-dom';
import { Home } from './Pages/Home/Home';
import { Sprints } from './Pages/Sprints/ListarSprints/Sprints'
import { NovaSprint } from './Pages/Sprints/NovaSprints/NovaSprint';
import { EditarSprints} from './Pages/Sprints/EditarSprints/EditarSprints';
import { Usuarios } from './Pages/Usuarios/ListarUsuarios/Usuarios';
import { NovoUsuario } from './Pages/Usuarios/NovoUsuario/NovoUsuario';
import { EditarUsuario } from './Pages/Usuarios/EditarUsuario/EditarUsuario';
import { Tarefas } from './Pages/Tarefas/ListarTarefas/Tarefas';
import { NovaTarefa} from './Pages/Tarefas/NovaTarefa/NovaTarefa';
import { EditarTarefa } from './Pages/Tarefas/EditarTarefa/EditarTarefa';
import { Projetos } from './Pages/Projetos/ListarProjetos/Projetos';
import { NovoProjeto } from './Pages/Projetos/NovoProjeto/NovoProjeto';
import { EditarProjeto } from './Pages/Projetos/EditarProjeto/EditarProjeto';
import Historia from './Pages/Historias/ListarHistorias/Historia';
import NovaHistoria from './Pages/Historias/NovaHistoria/NovaHistoria';
import { EditarHistoria } from './Pages/Historias/EditarHistoria/EditarHistoria';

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
        <Route path='/projetos' element={<Projetos />} />
        <Route path='/projeto/novo' element={<NovoProjeto />} />
        <Route path='/projeto/editar' element={<EditarProjeto />} />
        <Route path='/sprints' element={<Sprints />} />
        <Route path='/sprints/nova' element={<NovaSprint />} />
        <Route path='/sprint/editar' element={<EditarSprints />} />
        <Route path='/historias' element={<Historia />} />
        <Route path='/historia/novo' element={<NovaHistoria />} />
        <Route path='/historia/editar' element={<EditarHistoria />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
