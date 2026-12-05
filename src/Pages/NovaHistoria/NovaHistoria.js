import { useEffect, useState } from "react";
import HistoriaAPI from "../../Services/HistoriaAPI";
import { SideBar } from "../../Components/SideBar/SideBar";
import { TopBar } from "../../Components/TopBar/TopBar";
import { Form } from "react-bootstrap";

function NovaHistoria() {
    const [nome, setNome] = useState("");
    const [descricao, setDescricao] = useState("");
    const [projetoId, setProjetoId] = useState(Number)

    async function handleSubmit(e) {
        e.preventDefault;
        try {
            await HistoriaAPI.CriarHistoria(nome, projetoId/*, descricao */);
        }
        catch (error) {
            console.error(`Um erro ocorreu ao tentar criar a história: ${error}`)
        }
    }

    return (
        <SideBar>
            <TopBar>
                <Form onSubmit={handleSubmit}>
                    <Form.Group controlId="formNome" className="mb3">
                        <Form.Label>Nome</Form.Label>
                        <Form.Control
                            type="text"
                            placeholder="Criar pagina de usuários"
                            name="nome"
                            value={nome}
                            onChange={(e) => (setNome(e.target.value))}
                            required
                        />
                    </Form.Group>

                    <Form.Group controlId="formProjetoId">
                        <Form.Label>Id do projeto</Form.Label>
                        <Form.Control
                            type="number"
                            placeholder="1"
                            name="projetoId"
                            value={projetoId}
                            onChange={(e)(setProjetoId(e.target.value))}
                            required
                        />
                    </Form.Group>

                    <Form.Group controlId="formDescricao">
                        <Form.Label>Descrição</Form.Label>
                        <Form.Control
                            type="text"
                            placeholder="Criar pagina de usuários, incluindo login, lista de usuários, perfis, etc."
                            name="descricao"
                            value={descricao}
                            onChange={(e) => (setDescricao(e.target.value))}
                            required
                        />
                    </Form.Group>
                </Form>
            </TopBar>
        </SideBar>
    )
}