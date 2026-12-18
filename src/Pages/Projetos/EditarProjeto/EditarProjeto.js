import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { SideBar } from "../../../Components/SideBar/SideBar";
import { TopBar } from "../../../Components/TopBar/TopBar";
import style from "./EditarProjeto.module.css";
import ProjetoAPI from "../../../Services/ProjetoAPI";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import { BsCloudCheckFill } from "react-icons/bs";
import { MdClose } from "react-icons/md"

export function EditarProjeto() {
    const location = useLocation();
    const navigate = useNavigate();
    const [id] = useState(location.state);
    const [nome, setNome] = useState("");
    const [descricao, setDescricao] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!isFormValid()) return;

        try {
            await ProjetoAPI.atualizarAsync(id, nome.trim(), descricao.trim());
            navigate("/projetos");
        } catch (error) {
            console.error("Erro ao atualizar projeto:", error);
        }
    };

    useEffect(() => {
        const buscarDadosProjeto = async () => {
            try {
                const projeto = await ProjetoAPI.obterAsync(id);
                setNome(projeto.nome);
                setDescricao(projeto.descricao || "");
            } catch (error) {
                console.error("Erro ao buscar dados do projeto:", error);
            }
        };

        if (id) {
            buscarDadosProjeto();
        }
    }, [id]);

    const isFormValid = () => nome.trim() !== "";

    return (
        <SideBar>
            <TopBar>
                <div className={style.pagina_conteudo}>
                    <h3>Editar Projeto</h3>

                    <Form onSubmit={handleSubmit}>
                        <Form.Group controlId="formNome" className="mb-3">
                            <Form.Label>Nome</Form.Label>
                            <div className={style.campo_icone}>
                                <Form.Control
                                    type="text"
                                    placeholder="Digite o nome do projeto"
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
                                    as="textarea"
                                    rows={3}
                                    maxLength={500}
                                    placeholder="Digite a descrição do projeto"
                                    name="descricao"
                                    value={descricao}
                                    onChange={(e) => setDescricao(e.target.value)}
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

                        <Button variant="primary" type="submit" disabled={!isFormValid()}>
                            <BsCloudCheckFill /> Salvar
                        </Button>
                    </Form>
                </div>
            </TopBar>
        </SideBar>
    );
}
