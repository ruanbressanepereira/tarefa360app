import { useState } from "react";
import { SideBar } from "../../../Components/SideBar/SideBar";
import { TopBar } from "../../../Components/TopBar/TopBar";
import style from "./NovoProjeto.module.css";
import { useNavigate } from "react-router-dom";
import ProjetoAPI from "../../../Services/ProjetoAPI";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import { IoMdSave } from "react-icons/io";
import { MdClose } from "react-icons/md"

export function NovoProjeto() {
    const [nome, setNome] = useState("");
    const [descricao, setDescricao] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!isFormValid()) return;
        const usuarioId = await JSON.parse(localStorage.getItem("Usuario")).id

        try {
            await ProjetoAPI.criarAsync(nome.trim(), descricao.trim(), usuarioId);
            navigate("/projetos");
        } catch (error) {
            console.error("Erro ao criar projeto:", error);
        }
    };

    const isFormValid = () => nome.trim() !== "";

    return (
        <SideBar>
            <TopBar>
                <div className={style.pagina_conteudo}>
                    <h3>Novo Projeto</h3>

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
                            <IoMdSave /> Salvar
                        </Button>
                    </Form>
                </div>
            </TopBar>
        </SideBar>
    );
}
