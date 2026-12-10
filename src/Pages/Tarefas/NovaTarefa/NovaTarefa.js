import { useState, useEffect } from "react"
import { SideBar } from "../../../Components/SideBar/SideBar"
import { TopBar } from "../../../Components/TopBar/TopBar"
import style from "./NovaTarefa.module.css"
import { useNavigate } from "react-router-dom"
import TarefaAPI from "../../../Services/TarefaAPI"
import HistoriaAPI from "../../../Services/HistoriaAPI"
import SprintsAPI from "../../../Services/SprintsAPI"
import ProjetoAPI from "../../../Services/ProjetoAPI";
import Form from "react-bootstrap/Form"
import Button from "react-bootstrap/Button"
import { IoMdSave } from "react-icons/io"

export function NovaTarefa() {
    const [nome, setNome] = useState('')
    const navigate = useNavigate()
    const [sprints, setSprints] = useState([])
    const [descricao, setDescricao] = useState("")
    const [historias, setHistorias] = useState([])
    const [projetos, setProjetos] = useState([]);

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (!isFormValid()) return

        try {
            await TarefaAPI.criarTarefaAsync(nome.trim())
            navigate('/tarefas')
        }
        catch (error) {
            console.error('Erro ao criar tarefa:', error)
        }
    }
    useEffect(() => {
        async function carregarSprintsEHistoriasEProjetos() {

            try {
                const listaSprints = await SprintsAPI.listarAsync(true)
                const listaHistorias = await HistoriaAPI.ListarHistorias(true)
                const listaProjetos = await ProjetoAPI.listarAsync(true)
                setProjetos(listaProjetos)
                setSprints(listaSprints)
                setHistorias(listaHistorias)
            }
            catch (error) {
                console.error(`Erro ao carregar a lista de historia/sprints: ${error}`)
            }
        }

        carregarSprintsEHistoriasEProjetos()
    }, [])



    const isFormValid = () => {
        return nome && descricao;
    }


    return (
        <SideBar>
            <TopBar>
                <div className={style.pagina_conteudo}>
                    <h3>Nova Tarefa</h3>

                    <Form onSubmit={handleSubmit}>
                        <Form.Group controlId="formNome" className="mb-3">
                            <Form.Label>Nome</Form.Label>
                            <Form.Control
                                type="text"
                                placeholder="Digite o nome da tarefa"
                                name="nome"
                                value={nome}
                                onChange={(e) => setNome(e.target.value)}
                                required
                            />
                        </Form.Group>
                        <Form.Group controlId="formProjeto" className="mb-3">
                                <Form.Label>Projeto</Form.Label>
                                <Form.Control
                                    as="select"
                                    name="projeto"
                                    value={tipoUsuario}
                                    onChange={(e) => setTipoUsuario(e.target.value)}
                                    required
                                >
                                    <option value="">Selecione o tipo de usuário</option>
                                    {TiposUsuarios.map((tipo) => (
                                        <option key={tipo.id} value={tipo.id}>{tipo.nome}</option>
                                    ))}
                                </Form.Control>
                            </Form.Group>


                        <Button variant="primary" type="submit" disabled={!isFormValid()}>
                            <IoMdSave /> Salvar
                        </Button>

                    </Form>
                </div>
            </TopBar>
        </SideBar>
    )
}

