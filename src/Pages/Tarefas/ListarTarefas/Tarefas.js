import Table from "react-bootstrap/esm/Table"
import { Link } from "react-router-dom";
import { SideBar } from "../../../Components/SideBar/SideBar";
import { TopBar } from "../../../Components/TopBar/TopBar";
import style from "./Tarefas.module.css";
import { MdEdit, MdDelete } from "react-icons/md";
import { useEffect, useState } from "react";
import TarefaAPI from "../../../Services/TarefaAPI";
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import { Form } from "react-bootstrap";


export function Tarefas() {
    const [tarefas, setTarefas] = useState([]);
    const [busca, setBusca] = useState("");
    const [mostrarModal, setMostrarModal] = useState(false);
    const [tarefaSelecionada, setTarefaSelecionada] = useState(null);
    const tarefasFiltradas = tarefas.filter((tarefa) =>
        tarefa.nome.toLowerCase().includes(busca.trim().toLowerCase())
    );

    const handleClickDeletarTarefa = (tarefa) => {
        setTarefaSelecionada(tarefa)
        setMostrarModal(true);
    }

    const handleDeletarTarefa = async () => {
        try {
            await TarefaAPI.deletarTarefaAsync(tarefaSelecionada.id);
            setTarefas(tarefas.filter(u => u.id !== tarefaSelecionada.id));
        } catch (error) {
            console.error("Erro ao deletar tarefa:", error);
        } finally {
            handleFecharModal()
        }
    };

    const handleFecharModal = () => {
        setMostrarModal(false);
        setTarefaSelecionada(null);
    }


    async function carregarTarefas() {
        try {
            const listaTarefas = await TarefaAPI.listarTarefaAsync(true);
            setTarefas(listaTarefas);
        }
        catch (error) {
            console.error("Erro ao carregar tarefas:", error);
        }
    }


    useEffect(() => {
        carregarTarefas();
    }, []);


    return (
        <SideBar>
            <TopBar>
                <div className={style.pagina_conteudo}>
                    <div className={style.pagina_cabecalho}>
                        <h3>Tarefas</h3>
                        <Link to='/tarefa/nova' className={style.botao_novo}>+ Nova</Link>
                    </div>

                    <Form>
                        <Form.Group>
                            <Form.Label>Nome</Form.Label>
                            <Form.Control
                                type="text"
                                placeholder="Nome da tarefa"
                                value={busca}
                                onChange={(e) => setBusca(e.target.value)}
                            />
                        </Form.Group>
                    </Form>

                    <div className={style.tabela}>
                        <Table responsive>
                            <thead className={style.tabela_cabecalho}>
                                <tr>
                                    <th>Nome</th>
                                    <th>Completa</th>
                                    <th>Ações</th>
                                </tr>
                            </thead>
                            <tbody className={style.tabela_corpo}>
                                {tarefasFiltradas.map((tarefa) => (
                                    <tr key={tarefa.id}>
                                        <td>{tarefa.nome}</td>
                                        <td>{tarefa.completa ? "Sim" : "Não"}</td>
                                        <td>
                                            <Link to='/tarefa/editar' state={tarefa.id} className={style.botao_editar}>
                                                <MdEdit />
                                            </Link>
                                            <button onClick={() => handleClickDeletarTarefa(tarefa)} className={style.botao_deletar}>
                                                <MdDelete />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </Table>
                    </div>

                    <Modal show={mostrarModal} onHide={handleFecharModal}>
                        <Modal.Header closeButton>
                            <Modal.Title>Confirmar</Modal.Title>
                        </Modal.Header>

                        <Modal.Body>
                            Tem certeza que deseja deletar a tarefa {tarefaSelecionada?.nome}?
                        </Modal.Body>

                        <Modal.Footer>
                            <Button variant="secondary" onClick={handleFecharModal}>
                                Cancelar
                            </Button>

                            <Button variant="danger" onClick={handleDeletarTarefa}>
                                Deletar
                            </Button>
                        </Modal.Footer>
                    </Modal>
                </div>
            </TopBar>
        </SideBar>
    )
}