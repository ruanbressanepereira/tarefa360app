import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { SideBar } from "../../../Components/SideBar/SideBar";
import { TopBar } from "../../../Components/TopBar/TopBar";
import style from "./EditarTarefa.module.css";
import TarefaAPI from "../../../Services/TarefaAPI";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import { BsCloudCheckFill } from "react-icons/bs";

export function EditarTarefa() {
    const location = useLocation();
    const navigate = useNavigate();

    const [id] = useState(location.state);
    const [nome, setNome] = useState('');
    const [completa, setCompleta] = useState(false);


    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!isFormValid()) return;

        try {
            await TarefaAPI.atualizarTarefaAsync(id, nome.trim(), completa);

            if (completa) {
                await TarefaAPI.completarTarefaAsync(id);
            }
            navigate('/tarefas');
        }
        catch (error) {
            console.error('Erro ao atualizar tarefa:', error);
        }
    };



    useEffect(() => {
        const buscarDadosTarefa = async () => {
            try {
                const tarefa = await TarefaAPI.obterTarefaAsync(id);
                setNome(tarefa.nome);
                setCompleta(tarefa.completa);
            } catch (error) {
                console.error('Erro ao buscar dados da tarefa:', error);
            }
        };

        buscarDadosTarefa();
    }, [id]);

    const isFormValid = () => {
        return nome.trim() !== '';
    };

    return (
        <SideBar>
            <TopBar>
                <div className={style.pagina_conteudo}>
                    <h3>Editar Tarefa</h3>

                    <Form onSubmit={handleSubmit}>
                        <div className={style.pagina_coluna1}>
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
                        </div>

                        <div className={style.pagina_coluna2}>
                            <Form.Group controlId="formCompleta" className="mb-3">
                                <Form.Check
                                    type="checkbox"
                                    label="Completa"
                                    checked={completa}
                                    onChange={(e) => setCompleta(e.target.checked)}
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