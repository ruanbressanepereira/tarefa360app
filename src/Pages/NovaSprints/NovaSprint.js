import { useState } from "react";
import { SideBar } from "../../Components/SideBar/SideBar";
import { TopBar } from "../../Components/TopBar/TopBar";
import style from "./NovaSprint.module.css";
import { useNavigate } from "react-router-dom";
import SprintsAPI from "../../Services/SprintsAPI";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import { BsCloudCheckFill } from "react-icons/bs";
import { IoMdSave } from "react-icons/io";

export function NovaSprint() {
    const [nome, setNome] = useState("");
    const [projeto, setProjeto] = useState("");
    const [inicio, setInicio] = useState("");
    const [fim, setFim] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!isFormValid()) return;

        try {
            await SprintsAPI.criarAsync(nome.trim(), projeto.trim(), inicio.trim(), fim.trim());
            navigate("/sprints");
        } catch (error) {
            console.error("Erro ao criar sprints:", error);
        }
    };

    const isFormValid = () => nome.trim() !== "";

    return (
        <SideBar>
            <TopBar>
                <div className={style.pagina_conteudo}>
                    <h3>Nova Sprint</h3>

                    <Form onSubmit={handleSubmit}>
                        <Form.Group controlId="formNome" className="mb-3">
                            <Form.Label>Nome</Form.Label>
                            <Form.Control
                                type="text"
                                placeholder="Digite o nome da sprint"
                                name="nome"
                                value={nome}
                                onChange={(e) => setNome(e.target.value)}
                                required
                            />
                        </Form.Group>

                        <Form.Group controlId="formProjeto" className="mb-3">
                            <Form.Label>Projeto</Form.Label>
                            <Form.Control
                                type="text"
                                placeholder="Digite o projeto"
                                name="projeto"
                                value={projeto}
                                onChange={(e) => setProjeto(e.target.value)}
                            />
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
