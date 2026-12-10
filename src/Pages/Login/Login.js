import { useState } from "react";
import Form from "react-bootstrap/Form";
import style from "./Login.module.css"
import { FaEye } from "react-icons/fa";
import Button from "react-bootstrap/esm/Button";
function Login() {
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");

    const [verSenha, setVerSenha] = useState("password")

    async function handleSubmit ()
    {

    }

    function alterarVisibilidadeSenha ()
    {
        setVerSenha(verSenha = "password" ? "text" : "password");
    }

    function validacao ()
    {
        return senha !== "" && email !== "";
    }

    return <>
        <Form className={style.pagina_conteudo} onSubmit={handleSubmit()}>
            <Form.Group controlId="formEmail" className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control
                    type="email"
                    name="email"
                    placeholder="Digite seu email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required />
            </Form.Group>

            <Form.Group controlId="formSenha" className="mb-3">
                <Form.Label>Senha</Form.Label>
                <Form.Control
                type={verSenha}
                name="senha"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                required />
                <Button type="button" onClick={alterarVisibilidadeSenha()}><FaEye /></Button>
            </Form.Group>

            <Button type="submit" variant="warning" disabled={!validacao()}>Entrar</Button>
        </Form>
    </>
}