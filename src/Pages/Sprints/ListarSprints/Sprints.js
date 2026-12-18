import Table from "react-bootstrap/esm/Table";
import { Link } from "react-router-dom";
import { SideBar } from "../../../Components/SideBar/SideBar";
import { TopBar } from "../../../Components/TopBar/TopBar";
import style from "./Sprints.module.css";
import { MdEdit, MdDelete } from "react-icons/md";
import { useEffect, useState } from "react";
import SprintsAPI from "../../../Services/SprintsAPI";
import ProjetoAPI from "../../../Services/ProjetoAPI";
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import { Form } from "react-bootstrap";
import { MdClose } from "react-icons/md";


export function Sprints() {
    const [sprints, setSprints] = useState([]);
    const [mostrarModal, setMostrarModal] = useState(false);
    const [sprintSelecionado, setSprintSelecionado] = useState(null);
    const [, setListaOriginal] = useState([])
    const [listaDeNomes, setListaDeNomes] = useState([]);
    const [nome, setNome] = useState("");
    const [projetos, setProjetos] = useState([]);
    const [projetoFiltro, setProjetoFiltro] = useState("");


    const handleClickDeletar = (sprint) => {
        setSprintSelecionado(sprint);
        setMostrarModal(true);
    };
    async function carregarProjetos() {
        const lista = await ProjetoAPI.listarAsync(true);
        setProjetos(lista ?? []);
    }


    const handleDeletar = async () => {
        try {
            await SprintsAPI.deletarAsync(sprintSelecionado.id);
            setListaDeNomes(sprints.filter(sprint => sprint.id !== sprintSelecionado.id));
            setSprints(sprints.filter(u => u.id !== sprintSelecionado.id));
        } catch (error) {
            console.error("Erro ao deletar sprint:", error);
        } finally {
            handleFecharModal();
        }
    };

    const handleFecharModal = () => {
        setMostrarModal(false);
        setSprintSelecionado(null);
    };

    async function carregarSprints() {
        try {
            const listaSprints = await SprintsAPI.listarAsync(true);
            setSprints(listaSprints);
            setListaOriginal(listaSprints);
            setListaDeNomes(listaSprints);
        } catch (error) {
            console.error("Erro ao carregar sprints:", error);
        }
    }

    const handleBuscarPorNome = async (nomeBuscado) => {
        setNome(nomeBuscado);

        if (!nomeBuscado) {
            setListaDeNomes(sprints);
        }
        else {
            try {
                setListaDeNomes(sprints.filter((lista) => (lista.nome.toLowerCase().includes(nomeBuscado.toLowerCase()))));
            } catch (error) {
                console.error("Erro ao buscar sprints:", error);
            }
        }
    };

    useEffect(() => {
        carregarSprints();
        carregarProjetos();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const formatarData = (data) => new Date(data).toLocaleDateString("pt-BR");

    const sprintsFiltradas = listaDeNomes.filter(
        (s) => !projetoFiltro || s.projetoId === Number(projetoFiltro)
    );

    return (
        <SideBar>
            <TopBar>
                <div className={style.pagina_conteudo}>
                    <div className={style.pagina_cabecalho}>

                        <div className={style.bloco_titulo}>
                            <h3>Sprints</h3>

                            <Form >
                                <Form.Group className={style.campo_busca}>
                                    <Form.Control
                                        type="text"
                                        placeholder="Nome da sprint"
                                        value={nome}
                                        onChange={(e) => handleBuscarPorNome(e.target.value)}
                                    />

                                    {nome && (
                                        <button
                                            type="button"
                                            className={style.botao_limpar}
                                            onClick={() => handleBuscarPorNome("")}
                                            aria-label="Limpar nome"
                                        >
                                            <MdClose />
                                        </button>
                                    )}
                                </Form.Group>
                            </Form>
                        </div>

                        <div className={style.cabecalho_acoes}>
                            <Form.Select className={style.filtro_projeto}
                                value={projetoFiltro}
                                onChange={(e) => setProjetoFiltro(e.target.value)}
                            >
                                <option value="">Projetos</option>
                                {projetos.map((p) => (
                                    <option key={p.id} value={p.id}>{p.nome}</option>
                                ))}
                            </Form.Select>


                            <Link to="/sprints/nova" className={style.botao_novo}>+ Nova </Link>
                        </div>
                    </div>
                    <div className={style.tabela}>
                        <Table responsive>
                            <thead className={style.tabela_cabecalho}>
                                <tr>
                                    <th className={style.colunanome}>Nome</th>
                                    <th className={style.colunainicio}>Início</th>
                                    <th className={style.colunafim}>Fim</th>
                                    <th className={style.colunaacoes}>Ações</th>
                                </tr>
                            </thead>
                            <tbody className={style.tabela_corpo}>
                                {sprintsFiltradas.map((sprint) => (
                                    <tr key={sprint.id}>
                                        <td className={style.colunanome}>{sprint.nome}</td>
                                        <td className={style.colunainicio}>{formatarData(sprint.dataInicio)}</td>
                                        <td className={style.colunafim2}>{formatarData(sprint.dataFim)}</td>
                                        <td className={style.colunaacoes}>
                                            <div className={style.botoes}>
                                                <Link to="/sprint/editar" state={sprint.id} className={style.botao_editar}>
                                                    <MdEdit />
                                                </Link>
                                                <button onClick={() => handleClickDeletar(sprint)} className={style.botao_deletar}>
                                                    <MdDelete />
                                                </button>
                                            </div>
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
                            Tem certeza que deseja deletar a sprint {sprintSelecionado?.nome}?
                        </Modal.Body>
                        <Modal.Footer>
                            <Button variant="secondary" onClick={handleFecharModal}>
                                Cancelar
                            </Button>
                            <Button variant="danger" onClick={handleDeletar}>
                                Deletar
                            </Button>
                        </Modal.Footer>
                    </Modal>
                </div>
            </TopBar>
        </SideBar>
    );
}
