import { useState } from "react";
import { SideBar } from "../../Components/SideBar/SideBar";
import { TopBar } from "../../Components/TopBar/TopBar";
import style from "./NovaTarefa.module.css";
import { useNavigate } from "react-router-dom";
import TarefaAPI from "../../Services/TarefaAPI";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import { BsCloudCheckFill } from "react-icons/bs";
import { IoMdSave } from "react-icons/io";

export function NovaTarefa() {
    const [nome, setNome] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!isFormValid()) return;

        try {
            await TarefaAPI.criarTarefaAsync(nome.trim());
            navigate('/tarefas');
        }
        catch (error) {
            console.error('Erro ao criar tarefa:', error);
        }
    };

    const isFormValid = () => {
        return nome.trim() !== '';
    };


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


                        <Button variant="primary" type="submit" disabled={!isFormValid()}>
                            <IoMdSave /> Salvar
                        </Button>

                    </Form>
                </div>
            </TopBar>
        </SideBar>
    );
}

