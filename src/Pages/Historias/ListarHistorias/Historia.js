import { useEffect, useState } from "react";
import { SideBar } from "../../../Components/SideBar/SideBar";
import { TopBar } from "../../../Components/TopBar/TopBar";
import ProjetoAPI from "../../../Services/ProjetoAPI";
import HistoriaAPI from "../../../Services/HistoriaAPI";
import style from "./Historia.module.css";
import Modal from "react-bootstrap/Modal";
import Table from "react-bootstrap/esm/Table";
import Button from "react-bootstrap/Button";
import { MdEdit, MdDelete } from "react-icons/md";
import { Link } from "react-router-dom";
import Form from "react-bootstrap/Form";
import { MdClose } from "react-icons/md"


function Historia() {
    const [nome, setNome] = useState("");
    const [historias, setHistorias] = useState([]);
    const [historiasPesquisa, setHistoriasPesquisa] = useState([]);
    const [listaOriginal, setListaOriginal] = useState([]);
    const [projetos, setProjetos] = useState([]);
    const [mostrarModal, setMostrarModal] = useState(false);
    const [historiaSelecionada, setHistoriaSelecionada] = useState(null);
    const [projetoFiltro, setProjetoFiltro] = useState("");

    const handleClickDeletar = (historia) => {
        setHistoriaSelecionada(historia);
        setMostrarModal(true);
    };

    const handleFecharModal = () => {
        setMostrarModal(false);
        setHistoriaSelecionada(null);
    };

    const handleBuscarPorNome = async (nomeBuscado) => {
        setNome(nomeBuscado);

        if (!nomeBuscado) {
            setHistoriasPesquisa(historias);
        }
        else {
            try {
                setHistoriasPesquisa(historias.filter((lista) => (lista.nome.toLowerCase().includes(nomeBuscado.toLowerCase()))));
            } catch (error) {
                console.error("Erro ao buscar historias:", error);
            }
        }
    };

    async function handleDeletar() {
        try {
            await HistoriaAPI.DeletarHistoria(historiaSelecionada.id);
            setHistoriasPesquisa(
                historias.filter((historia) => historia.id !== historiaSelecionada.id)
            );
            setListaOriginal(
                listaOriginal.filter((historia) => historia.id !== historiaSelecionada.id)
            )
            setHistoriasPesquisa(
                historiasPesquisa.filter((historia) => historia.id !== historiaSelecionada.id)
            )
            handleFecharModal();
        } catch (error) {
            console.error(`Um erro ocorreu ao tentar deletar a história: ${error}`);
        }
    }

    async function CarregarHistorias() {
        try {
            const historias2 = await HistoriaAPI.ListarTodasHistorias(true);
            setHistorias(historias2);
            setListaOriginal(historias2);
            setHistoriasPesquisa(historias2);
            const projetos2 = await ProjetoAPI.listarAsync(true);
            await setProjetos(projetos2);
        } catch (error) {
            console.error(`Erro ocorreu ao tentar carregar histórias: ${error}`);
        }
    }

    function handleProjetoFiltro(projeto) {
        setProjetoFiltro(projeto);

        if (Number(projeto) > 0) {
            setHistorias(listaOriginal.filter((h) => h.projetoId === Number(projeto)));
            setHistoriasPesquisa(listaOriginal.filter((h) => h.projetoId === Number(projeto) && h.nome.toLowerCase().includes(nome.toLowerCase())));
            return;
        }

        setHistorias(listaOriginal);
        setHistoriasPesquisa(listaOriginal.filter((h) => h.nome.toLowerCase().includes(nome.toLowerCase())));
    }

    useEffect(() => {
        CarregarHistorias();
    }, []);

    return (
        <SideBar>
            <TopBar>
                <div className={style.pagina_conteudo}>
                    <div className={style.pagina_cabecalho}>
                        <h3>Histórias</h3>

                        <div className={style.cabecalho_acoes}>
                            <Form.Select className={style.filtro_projeto}
                                value={projetoFiltro}
                                onChange={(e) => handleProjetoFiltro(e.target.value)}
                            >
                                <option value="">Projeto</option>
                                {projetos.map((p) => (
                                    <option key={p.id} value={p.id}>{p.nome}</option>
                                ))}
                            </Form.Select>
                            <Link to="/historia/novo" className={style.botao_novo}>
                                + Nova
                            </Link>
                        </div>
                    </div>

                    <Form className={style.campo_busca}>
                        <Form.Group>
                            <Form.Control
                                type="text"
                                placeholder="Nome da história"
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
                <div className={style.tabela}>
                    <Table responsive >
                        <thead className={style.tabela_cabecalho}>
                            <tr>
                                <th className={style.coluna4x4}>Nome</th>
                                <th className={style.coluna4x4}>Projeto</th>
                                <th className={style.coluna4x4}>Descrição</th>
                                <th className={style.coluna4x4}>Ações</th>
                            </tr>
                        </thead>
                        <tbody className={style.tabela_corpo}>
                            {historiasPesquisa.map((historia) => (
                                <tr key={historia.id}>
                                    <td className={style.coluna4x4}>{historia.nome}</td>
                                    <td className={style.coluna4x4}>
                                        {projetos.filter((p) => p.id === historia.projetoId)[0]?.nome}
                                    </td>
                                    <td className={style.coluna4x4}>{historia.descricao}</td>
                                    <td className={style.coluna4x4}>
                                        <Link
                                            to="/historia/editar"
                                            state={historia.id}
                                            className={style.botao_editar}
                                        >
                                            <MdEdit />
                                        </Link>
                                        <button
                                            onClick={() => handleClickDeletar(historia)}
                                            className={style.botao_deletar}
                                        >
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
                        Tem certeza que deseja deletar a historia {historiaSelecionada?.nome}
                        ?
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
        </SideBar >
    );
}

export default Historia;