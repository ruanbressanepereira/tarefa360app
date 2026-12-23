import Table from "react-bootstrap/esm/Table";
import { Link } from "react-router-dom";
import { SideBar } from "../../../Components/SideBar/SideBar";
import { TopBar } from "../../../Components/TopBar/TopBar";
import style from "./Projetos.module.css";
import { MdEdit, MdDelete, MdClose } from "react-icons/md";
import { useEffect, useState } from "react";
import ProjetoAPI from "../../../Services/ProjetoAPI";
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import { Form } from "react-bootstrap";

export function Projetos() {
    const [projetos, setProjetos] = useState([]);
    const [mostrarModal, setMostrarModal] = useState(false);
    const [projetoSelecionado, setProjetoSelecionado] = useState(null);
    const [listaDeNomes, setListaDeNomes] = useState([]);
    const [nome, setNome] = useState("");


    const handleClickDeletar = (projeto) => {
        setProjetoSelecionado(projeto);
        setMostrarModal(true);
    };

    const handleFecharModal = () => {
        setMostrarModal(false);
        setProjetoSelecionado(null);
    };

    const handleDeletar = async () => {
        try {
            await ProjetoAPI.deletarAsync(projetoSelecionado.id);
            setListaDeNomes(projetos.filter(projeto => projeto.id !== projetoSelecionado.id));
            setProjetos(projetos.filter(projeto => projeto.id !== projetoSelecionado.id));
        } catch (error) {
            console.error("Erro ao deletar projeto:", error);
        } finally {
            handleFecharModal();
        }
    };

    async function carregarProjetos() {
        try {
            const listaProjetos = await ProjetoAPI.listarAsync(true);
            setProjetos(listaProjetos);
            setListaDeNomes(listaProjetos);
        } catch (error) {
            console.error("Erro ao carregar projetos:", error);
        }
    }

    const handleBuscarPorNome = async (nomeBuscado) => {
        setNome(nomeBuscado);

        if (nomeBuscado === "") {
            setListaDeNomes(projetos);
        }
        else {
            try {
                setListaDeNomes(projetos.filter((lista) => (lista.nome.toLowerCase().includes(nomeBuscado.toLowerCase()))));
            } catch (error) {
                console.error("Erro ao buscar projetos:", error);
            }
        }
    };

    useEffect(() => {
        carregarProjetos();
    }, []);

    return (
        <SideBar>
            <TopBar>
                <div className={style.pagina_conteudo}>
                    <div className={style.pagina_cabecalho}>

                        <h3 className={style.bloco_titulo}>Projetos</h3>

                        <Link to="/projeto/novo" className={style.botao_novo}>+ Novo</Link>
                    </div>

                    <Form className={style.campo_busca}>
                        <Form.Group>
                            <Form.Control
                                type="text"
                                placeholder="Nome do projeto"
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
                        <Table responsive>
                            <thead className={style.tabela_cabecalho}>
                                <tr>
                                    <th className={style.coluna3x3}>Nome</th>
                                    <th className={style.coluna3x3}>Descrição</th>
                                    <th className={style.coluna3x3}>Ações</th>
                                </tr>
                            </thead>
                            <tbody className={style.tabela_corpo}>
                                {listaDeNomes.map((projeto) => (
                                    <tr key={projeto.id}>
                                        <td className={style.coluna3x3}>{projeto.nome}</td>
                                        <td className={style.coluna3x3}>{projeto.descricao}</td>
                                        <td className={style.coluna3x3}>
                                            <div className={style.botoes}>
                                                <Link to="/projeto/editar" state={projeto.id} className={style.botao_editar}>
                                                    <MdEdit />
                                                </Link>
                                                <button onClick={() => handleClickDeletar(projeto)} className={style.botao_deletar}>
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
                            Tem certeza que deseja deletar o projeto {projetoSelecionado?.nome}?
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
