import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { SideBar } from "../../../Components/SideBar/SideBar";
import { TopBar } from "../../../Components/TopBar/TopBar";
import style from "./EditarHistoria.module.css";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import { BsCloudCheckFill } from "react-icons/bs";
import ProjetoAPI from "../../../Services/ProjetoAPI";
import HistoriaAPI from "../../../Services/HistoriaAPI";
import { MdClose } from "react-icons/md"

export function EditarHistoria() {
    const location = useLocation();
    const navigate = useNavigate();
    const [id] = useState(location.state);
    const [nome, setNome] = useState("");
    const [descricao, setDescricao] = useState("");
    const [projetoId, setProjetoId] = useState("")
    const [estado, setEstado] = useState("")
    const [estadosValidos, setEstadosValidos] = useState([])
    const [projetos, setProjetos] = useState([])

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!isFormValid()) return;

        try {
            await HistoriaAPI.AtualizarHistoria(id, nome, descricao, projetoId, estado);
            navigate("/historias");
        } catch (error) {
            console.error("Erro ao atualizar projeto:", error);
        }
    };

    useEffect(() => {
        const buscarDadosHistoria = async () => {
            try {
                const historia = await HistoriaAPI.ObterHistoria(id);
                setNome(historia.nome);
                setDescricao(historia.descricao);
                console.log(historia.estado);
                setEstado(historia.estado)
                setProjetoId(historia.projetoId);

                const EstadosValidos = await HistoriaAPI.ListarEstadosValidos();
                setEstadosValidos(EstadosValidos);

                const Projetos = await ProjetoAPI.listarAsync(true);
                setProjetos(Projetos)
            } catch (error) {
                console.error("Erro ao buscar dados do projeto:", error);
            }
        };

        if (id) {
            buscarDadosHistoria();
        }
    }, [id]);

    const isFormValid = () => { return nome && descricao && projetoId !== null && projetoId !== undefined && (Number)(estado) > 0 };

    return (
        <SideBar>
            <TopBar>
                <div className={style.pagina_conteudo}>
                    <h3>Editar Historia</h3>

                    <Form onSubmit={handleSubmit}>
                        <Form.Group controlId="formNome" className="mb-3">
                            <Form.Label>Nome</Form.Label>
                            <div className={style.campo_icone}>
                                <Form.Control
                                    type="text"
                                    placeholder="Digite o nome da história"
                                    name="nome"
                                    maxLength={100}
                                    minLength={3}
                                    value={nome}
                                    onChange={(e) => setNome(e.target.value)}
                                    required
                                />
                                {nome && (
                                    <button
                                        type="button"
                                        className={style.botao_limpar}
                                        onClick={() => setNome("")}
                                        aria-label="Limpar nome"
                                    >
                                        <MdClose />
                                    </button>
                                )}
                            </div>
                        </Form.Group>

                        <Form.Group controlId="formDescricao" className="mb-3">
                            <Form.Label>Descrição</Form.Label>
                            <div className={style.campo_icone}>
                                <Form.Control
                                    type="text"
                                    placeholder="Digite a descrição da história"
                                    name="descricao"
                                    maxLength={500}
                                    value={descricao}
                                    onChange={(e) => setDescricao(e.target.value)}
                                    required
                                />

                                {descricao && (
                                    <button
                                        type="button"
                                        className={style.botao_limpar}
                                        onClick={() => setDescricao("")}
                                        aria-label="Limpar nome"
                                    >
                                        <MdClose />
                                    </button>
                                )}
                            </div>
                        </Form.Group>

                        <Form.Group controlId="formProjetoId" className="mb-3">
                            <Form.Label>Projeto</Form.Label>
                            <Form.Control
                                as="select"
                                name="projetoId"
                                value={projetoId}
                                onChange={(e) => setProjetoId(e.target.value)}
                                required>
                                {projetos.map((projeto) => (<option value={projeto.id}>{projeto.nome}</option>))}
                            </Form.Control>
                        </Form.Group>

                        <Form.Group controlId="formEstado" className="mb-3">
                            <Form.Control
                                as="select"
                                name="estado"
                                value={estado}
                                onChange={(e) => setEstado(e.target.value)}
                                required>
                                {estadosValidos.map((estados) => (<option value={estados.estado}>{estados.nome}</option>))}
                            </Form.Control>
                        </Form.Group>

                        <Button variant="primary" type="submit" disabled={!isFormValid()}>
                            <BsCloudCheckFill /> Salvar
                        </Button>
                    </Form>
                </div>
            </TopBar>
        </SideBar>
    );
}
