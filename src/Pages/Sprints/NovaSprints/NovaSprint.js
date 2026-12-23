import { useState, useEffect } from "react";
import { SideBar } from "../../../Components/SideBar/SideBar";
import { TopBar } from "../../../Components/TopBar/TopBar";
import style from "./NovaSprint.module.css";
import { useNavigate } from "react-router-dom";
import SprintsAPI from "../../../Services/SprintsAPI";
import ProjetoAPI from "../../../Services/ProjetoAPI";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import { IoMdSave } from "react-icons/io";
import { MdClose } from "react-icons/md";

export function NovaSprint() {
    const [nome, setNome] = useState("");
    const [projetos, setProjetos] = useState([]);
    const [projetoId, setProjetoId] = useState("");
    const [inicio, setInicio] = useState("");
    const [fim, setFim] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!isFormValid()) return;

        try {
            await SprintsAPI.criarAsync(nome.trim(), projetoId, inicio, fim);
            navigate("/sprints");
        } catch (error) {
            console.error("Erro ao criar sprints:", error);
        }
    };

    const isFormValid = () =>
        nome.trim() !== "" &&
        projetoId !== "";

    useEffect(() => {
        async function carregarProjetos() {
            const lista = await ProjetoAPI.listarAsync(true);
            setProjetos(lista ?? []);
        }
        carregarProjetos();
    }, []);

    return (
        <SideBar>
            <TopBar>
                <div className={style.pagina_conteudo}>
                    <h3>Nova Sprint</h3>

                    <Form onSubmit={handleSubmit}>
                        <Form.Group controlId="formNome" className="mb-3">
                            <Form.Label>Nome</Form.Label>
                            <div className={style.campo_icone}>
                                <Form.Control
                                    type="text"
                                    placeholder="Digite o nome da sprint"
                                    name="nome"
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
                            <div className={style.campo_projetos}>
                                <Form.Control
                                    as="select"
                                    placeholder="ProjetoID"
                                    value={projetoId}
                                    onChange={(e) => setProjetoId(e.target.value)}
                                    required
                                >
                                    <option value="">Selecione o projeto</option>
                                    {projetos.map((projeto) => (
                                        <option key={projeto.id} value={projeto.id}>
                                            {projeto.nome}
                                        </option>
                                    ))}
                                </Form.Control>
                            </div>
                        </Form.Group>

                        <div className={style.pagina_coluna1}>
                            <Form.Group controlId="formInicio" className="mb-3">
                                <Form.Label>Inicio</Form.Label>
                                <Form.Control
                                    type="date"
                                    placeholder="Digite a data inicial"
                                    name="inicio"
                                    value={inicio}
                                    onChange={(e) => setInicio(e.target.value)}
                                />
                            </Form.Group>

                            <Form.Group controlId="formFim" className="mb-3">
                                <Form.Label>Fim</Form.Label>
                                <Form.Control
                                    type="date"
                                    placeholder="Digite a data final"
                                    name="fim"
                                    value={fim}
                                    onChange={(e) => setFim(e.target.value)}
                                />
                            </Form.Group>

                        </div>

                        <Button variant="primary" type="submit" disabled={!isFormValid()}>
                            <IoMdSave /> Salvar
                        </Button>
                    </Form>
                </div>
            </TopBar>
        </SideBar>
    );
}
