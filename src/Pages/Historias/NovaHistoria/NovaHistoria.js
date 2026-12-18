import { useEffect, useState } from "react";
import HistoriaAPI from "../../../Services/HistoriaAPI";
import { SideBar } from "../../../Components/SideBar/SideBar";
import { TopBar } from "../../../Components/TopBar/TopBar";
import { Button, Form } from "react-bootstrap";
import ProjetoAPI from "../../../Services/ProjetoAPI";
import style from "./NovaHistoria.module.css";
import { useNavigate } from "react-router-dom";
import { IoMdSave } from "react-icons/io";
import { MdClose } from "react-icons/md"

function NovaHistoria() {
    const [nome, setNome] = useState("");
    const [projetos, setProjetos] = useState([]);
    const [descricao, setDescricao] = useState("");
    const navigate = useNavigate()
    const [projetoId, setProjetoId] = useState(Number)

    async function handleSubmit(e) {
        e.preventDefault();
        try {
            await HistoriaAPI.CriarHistoria(nome, projetoId, descricao);
            navigate("/historias")
        }
        catch (error) {
            console.error(`Um erro ocorreu ao tentar criar a história: ${error}`)
        }
    }

    function validarFormulario() {
        return nome && descricao && projetoId !== null && projetoId !== undefined
    }

    useEffect(() => {
        async function carregarProjetos() {

            try {
                const listaProjetos = await ProjetoAPI.listarAsync(true);
                setProjetos(listaProjetos);
                setProjetoId(listaProjetos[0]?.id)
            }
            catch (error) {
                console.error(`Erro ao carregar a história: ${error}`)
            }
        }

        carregarProjetos();
    }, [])

    return (
        <SideBar>
            <TopBar>
                <div className={style.pagina_conteudo}>
                    <h3>Nova História</h3>
                    <Form onSubmit={handleSubmit} className={style.form}>
                        <Form.Group controlId="formNome" className="mb-3">
                            <Form.Label>Nome</Form.Label>
                            <div className={style.campo_icone}>
                                <Form.Control
                                    type="text"
                                    placeholder="Criar pagina de usuários"
                                    name="nome"
                                    maxLength={100}
                                    minLength={3}
                                    value={nome}
                                    onChange={(e) => (setNome(e.target.value))}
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
                                name="projetoId"
                                value={projetoId}
                                onChange={(e) => (setProjetoId(e.target.value))}
                                required
                            >
                                {projetos.map((projeto) => (<option value={projeto.id}>{projeto.nome}</option>))}
                            </Form.Control>
                        </Form.Group>

                        <Form.Group controlId="formDescricao" className="mb-3">
                            <Form.Label>Descrição</Form.Label>
                            <div className={style.campo_icone}>
                                <Form.Control
                                    type="text"
                                    placeholder="Criar pagina de usuários, incluindo login, lista de usuários, perfis, etc."
                                    name="descricao"
                                    maxLength={500}
                                    value={descricao}
                                    onChange={(e) => (setDescricao(e.target.value))}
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

                        <Button variant="primary" type="sumbit" disabled={!validarFormulario()}>
                            <IoMdSave /> Salvar
                        </Button>

                    </Form>
                </div>
            </TopBar>
        </SideBar>
    )
}

export default NovaHistoria;