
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
import { Sprints } from './Pages/Sprints/Sprints'
import { NovaSprint } from './Pages/NovaSprints/NovaSprint';
import { EditarSprints} from './Pages/EditarSprints/EditarSprints';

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
      </Routes>
    </BrowserRouter>
  );
}

export default App;
