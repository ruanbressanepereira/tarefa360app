import { useEffect, useState } from "react";
import Form from "react-bootstrap/Form";
import style from "./Login.module.css"
import Button from "react-bootstrap/esm/Button";
import LoginAPI from "../../Services/LoginAPI";
import { useNavigate } from "react-router-dom";
import centroEsquerdo from "../../Assets/centroEsquerdo.png";
import inferiorDireito from "../../Assets/inferiorDireito.png";
import superiorDireito from "../../Assets/superiorDireito.png";

function Login() {
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const UsuarioObtido = await LoginAPI.FazerLogin(email, senha);

            localStorage.setItem("Usuario", JSON.stringify(UsuarioObtido));

            navigate("/usuarios");
        }
        catch (error) {
            alert(`Um erro ocorreu ao tentar fazer login: ${error}`)
            console.error(error)
        }
    }

    function validacao() {
        return senha !== "" && email !== "";
    }

    useEffect(() => {
        const usuario = JSON.parse(localStorage.getItem("Usuario"));

        if (!usuario) return;
        if (!usuario.id || usuario.id === 0) return;
        if (!usuario.email) return;

        navigate("/usuarios");
    }, [navigate]);


    return <>
        <Form className={style.pagina_conteudo} onSubmit={handleSubmit}>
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
                    type="password"
                    name="senha"
                    value={senha}
                    onChange={(e) => setSenha(e.target.value)}
                    required />
            </Form.Group>

            <div>
                <Button type="submit" variant="warning" disabled={!validacao()}>Entrar</Button>
            </div>
        </Form>

        <img src={centroEsquerdo} className={style.centroEsquerdo} />
        <img src={inferiorDireito} className={style.inferiorDireito} />
        <img src={superiorDireito} className={style.superiorDireito} />
    </>
}

export default Login;