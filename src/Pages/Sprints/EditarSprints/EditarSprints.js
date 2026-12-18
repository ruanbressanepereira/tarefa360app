import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { SideBar } from "../../../Components/SideBar/SideBar";
import { TopBar } from "../../../Components/TopBar/TopBar";
import style from "./EditarSprints.module.css";
import SprintAPI from "../../../Services/SprintsAPI";
import ProjetoAPI from "../../../Services/ProjetoAPI";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import { BsCloudCheckFill } from "react-icons/bs";
import { MdClose } from "react-icons/md";

export function EditarSprints() {
    const location = useLocation();
    const navigate = useNavigate();
    const [id] = useState(location.state);
    const [nome, setNome] = useState("");
    const [projetos, setProjetos] = useState([]);
    const [projetoId, setProjetoId] = useState(Number);
    const [inicio, setInicio] = useState("");
    const [fim, setFim] = useState("");


    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!isFormValid()) return;

        try {
            await SprintAPI.atualizarAsync(id, nome.trim(), projetoId, inicio, fim);
            navigate("/sprints");
        } catch (error) {
            console.error("Erro ao atualizar sprint:", error);
        }
    };

    useEffect(() => {
        const buscarDadosSprint = async () => {
            try {
                const sprint = await SprintAPI.obterAsync(id);
                console.log("sprint:", sprint);

                setNome(sprint.nome);
                setProjetoId(sprint.projetoId ?? 0);
                setInicio(sprint.inicio);
                setFim(sprint.fim);
            } catch (error) {
                console.error("Erro ao buscar dados da sprint:", error);
            }
        };

        if (id) {
            buscarDadosSprint();

        }
    }, [id]);;

    useEffect(() => {
        async function carregarProjetos() {
            const lista = await ProjetoAPI.listarAsync(true);
            setProjetos(lista ?? []);
        }
        carregarProjetos();
    }, []);

    const isFormValid = () => nome.trim() !== "";

    return (
        <SideBar>
            <TopBar>
                <div className={style.pagina_conteudo}>
                    <h3>Editar Sprint</h3>

                    <Form onSubmit={handleSubmit}>
                        <Form.Group controlId="formNome" className="mb-3">
                            <Form.Label>Nome</Form.Label>
                            <div className={style.campo_icone}>
                                <Form.Control
                                    type="text"
                                    placeholder="Digite o novo nome da sprint"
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

                        <Form.Group controlId="formProjetoId" className="mb-3">
                            <Form.Label>Projetos</Form.Label>
                            <Form.Control
                                as="select"
                                placeholder="ProjetoID"
                                value={projetoId}
                                onChange={(e) => setProjetoId(e.target.value)}
                                required
                            >
                                {projetos.map((projeto) => (<option value={projeto.id}>{projeto.nome}</option>))}
                            </Form.Control>
                        </Form.Group>

                        <div className={style.pagina_coluna1}>
                            <Form.Group controlId="formInicio" className="mb-3">
                                <Form.Label>Início</Form.Label>
                                <Form.Control
                                    type="date"
                                    name="inicio"
                                    value={inicio}
                                    onChange={(e) => setInicio(e.target.value)}
                                />
                            </Form.Group>

                            <Form.Group controlId="formFim" className="mb-3">
                                <Form.Label>Fim</Form.Label>
                                <Form.Control
                                    type="date"
                                    name="fim"
                                    value={fim}
                                    onChange={(e) => setFim(e.target.value)}
                                />
                            </Form.Group>
                        </div>

                        <Button variant="primary" type="submit" disabled={!isFormValid()}>
                            <BsCloudCheckFill /> Salvar
                        </Button>
                    </Form>
                </div>

            </TopBar>
        </SideBar>
    );
}