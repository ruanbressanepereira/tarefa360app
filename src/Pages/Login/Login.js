import { useEffect, useState } from "react";
import Form from "react-bootstrap/Form";
import style from "./Login.module.css"
import LoginAPI from "../../Services/LoginAPI";
import { Link, useNavigate } from "react-router-dom";
import LogoAzul from "../../Assets/LogoAzul.png"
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
            <img src={LogoAzul} className={style.logo} alt="LogoAzul"/>
            <Form.Group controlId="formEmail" className="mb-3">
                <Form.Control
                    type="email"
                    className={style.input}
                    maxLength={200}
                    name="email"
                    placeholder="e-mail"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required />
            </Form.Group>

            <Form.Group controlId="formSenha" className="mb-3">
                <Form.Control
                    type="password"
                    className={style.input}
                    name="senha"
                    maxLength={100}
                    minLength={3}
                    placeholder="senha"
                    value={senha}
                    onChange={(e) => setSenha(e.target.value)}
                    required />
            </Form.Group>

            <div>
                <button type="submit" disabled={!validacao()} className={style.botao}>Entrar</button>
            </div>
            <div>
            <Link to="esqueciasenha" className={style.esqueciasenha}>esqueci minha senha</Link>
            </div>
        </Form>

        <img src={centroEsquerdo} className={style.centroEsquerdo} alt="centroEsquerdo"/>
        <img src={inferiorDireito} className={style.inferiorDireito} alt="inferiorDireito"/>
        <img src={superiorDireito} className={style.superiorDireito} alt="superiorDireito"/>
        
    </>
}

export default Login;