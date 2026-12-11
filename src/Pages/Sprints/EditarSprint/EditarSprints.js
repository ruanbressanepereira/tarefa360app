// import { useEffect, useState } from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import { SideBar } from "../../../Components/SideBar/SideBar";
// import { TopBar } from "../../../Components/TopBar/TopBar";
// import style from "./EditarSprints.module.css";
// import SprintAPI from "../../../Services/SprintsAPI";
// import Form from "react-bootstrap/Form";
// import Button from "react-bootstrap/Button";
// import { BsCloudCheckFill } from "react-icons/bs";
// import { SiYelp } from "react-icons/si";

// export function EditarSprints() {
//     const location = useLocation();
//     const navigate = useNavigate();
//     const [id] = useState(location.state);
//     const [nome, setNome] = useState("");
//     const [projetos, setProjetos] = useState([]);
//     const [projetoId, setProjetoId] = useState(Number);
//     const [inicio, setInicio] = useState("");
//     const [fim, setFim] = useState("");


//     const handleSubmit = async (e) => {
//         e.preventDefault();

//         if (!isFormValid()) return;

//         try {
//             await SprintAPI.atualizarAsync(id, nome.trim(), projetoId, inicio, fim);
//             navigate("/sprints");
//         } catch (error) {
//             console.error("Erro ao atualizar sprint:", error);
//         }
//     };

//     useEffect(() => {
//         const buscarDadosSprint = async () => {
//             try {
//                 const sprint = await SprintAPI.obterAsync(id);
//                 setNome(sprint.nome);
//                 setProjetos(sprint.projetos);
//                 setInicio(sprint.inicio);
//                 setFim(sprint.fim);
//             } catch (error) {
//                 console.error("Erro ao buscar dados da sprint:", error);
//             }
//         };

//         if (id) {
//             buscarDadosSprint();
//         }
//     }, [id]);

//     const isFormValid = () => nome.trim() != "";

//     return (
//         <SideBar>
//             <TopBar>
//                 <div className={style.pagina_conteudo}>
//                     <h3>Editar Sprint</h3>

//                     <Form onSubmit={handleSubmit}>
//                         <Form.Group controlId="formNome" className="mb-3">
//                             <Form.Label>Nome</Form.Label>
//                             <Form.Control
//                             type="text"
//                             placeholder="Digite o novo nome da sprint"
//                             name="nome"
//                             value={nome}
//                             onChange={(e) => setNome(e.target.value)}
//                             required
//                         />
//                         </Form.Group>

//                         <Form.Group controlId="formProjetoId" className="mb-3">
//                             <Form.Label>Projetos</Form.Label>
//                             <Form.Control
//                                 as="select"
//                                 placeholder="ProjetoID"
//                                 value={projetoId}
//                                 onChange={(e) => setProjetoId(e.target.value)}
//                                 required
//                             >
//                                 {projetos.map((projeto) => (<option value={projeto.id}>{projeto.nome}</option>))}
//                             </Form.Control>
//                         </Form.Group>
//                     </Form>
//                 </div>
                
//             </TopBar>
//         </SideBar>
//     );
// }