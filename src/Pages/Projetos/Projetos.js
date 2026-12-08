import Table from "react-bootstrap/esm/Table";
import { Link } from "react-router-dom";
import { SideBar } from "../../Components/SideBar/SideBar";
import { TopBar } from "../../Components/TopBar/TopBar";
import style from "./Projetos.module.css";
import { MdEdit, MdDelete } from "react-icons/md";
import { useEffect, useState } from "react";
import ProjetoAPI from "../../Services/ProjetoAPI";
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import { Form } from "react-bootstrap";

export function Projetos() {
    const [projetos, setProjetos] = useState([]);
    const [mostrarModal, setMostrarModal] = useState(false);
    const [projetoSelecionado, setProjetoSelecionado] = useState(null);
    const [listaOriginal, setListaOriginal] = useState([])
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
            setListaOriginal(listaProjetos);
        } catch (error) {
            console.error("Erro ao carregar projetos:", error);
        }
    }

    const handleBuscarPorNome = async (nomeBuscado) => {
        setNome(nomeBuscado);

        if (nomeBuscado == null) {
            setListaDeNomes(listaOriginal);
        }
        else {
            try {
                const projetosEncontrados = await ProjetoAPI.buscarPorNomeAsync(nomeBuscado);
                setListaDeNomes(projetosEncontrados ?? []);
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
                        <h3>Projetos</h3>
                        <Link to="/projeto/novo" className={style.botao_novo}>+ Novo</Link>
                    </div>
                    <Form>
                        <Form.Group>
                            <Form.Label>Nome</Form.Label>
                            <Form.Control
                                type="text"
                                placeholder="Nome do projeto"
                                value={nome}
                                onChange={(e) => handleBuscarPorNome(e.target.value)}
                            />
                        </Form.Group>
                    </Form>

                    <Table responsive>
                        <thead className={style.tabela_cabecalho}>
                            <tr>
                                <th>Nome</th>
                                <th>Descrição</th>
                                <th>Ações</th>
                            </tr>
                        </thead>
                        <tbody className={style.tabela_corpo}>
                            {listaDeNomes.map((projeto) => (
                                <tr key={projeto.id}>
                                    <td>{projeto.nome}</td>
                                    <td>{projeto.descricao}</td>
                                    <td>
                                        <Link to="/projeto/editar" state={projeto.id} className={style.botao_editar}>
                                            <MdEdit />
                                        </Link>
                                        <button onClick={() => handleClickDeletar(projeto)} className={style.botao_deletar}>
                                            <MdDelete />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </Table>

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
        </SideBar>
    );
}
