import { useEffect, useState } from "react";
import UsuarioAPI from "../../Services/UsuarioAPI"
import Form from "react-bootstrap/Form";
import style from "./Esqueciasenha.module.css"
import LoginAPI from "../../Services/LoginAPI";
import { useNavigate } from "react-router-dom";
import LogoAzul from "../../Assets/LogoAzul.png"
import centroEsquerdo from "../../Assets/centroEsquerdo.png";
import inferiorDireito from "../../Assets/inferiorDireito.png";
import superiorDireito from "../../Assets/superiorDireito.png";

function Esqueciasenha() {
    const [email, setEmail] = useState("");
    const [senhaRecuperada, setSenhaRecuperada] = useState("");
    const [novaSenha, setNovaSenha] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (senhaRecuperada)
            {
                const usuario = await UsuarioAPI.obterPorEmail(email);
                const response = await UsuarioAPI.alterarSenhaAsync(usuario.id, novaSenha, senhaRecuperada);
                alert("Senha alterada com sucesso");
                navigate("/Login");
                return;
            }

           const senhaObtida = await LoginAPI.RecuperarSenha(email);

           if (window.confirm(`Sua senha é ${senhaObtida}. Deseja altera-la?`))
           {
            alert("Digite sua nova senha na caixa.");
            setSenhaRecuperada(senhaObtida);
            return;
           }

            navigate("/usuarios");
        }
        catch (error) {
            alert(`Um erro ocorreu: ${error}`)
            console.error(error)
        }
    }

    function validacao() {
        if (!senhaRecuperada)
        return email !== "";

        return novaSenha !== "";
    }

    useEffect(() => {
        const usuario = JSON.parse(localStorage.getItem("Usuario"));

        if (!usuario) return;
        if (!usuario.id || usuario.id === 0) return;
        if (!usuario.email) return;

        navigate("/usuarios");
    }, [navigate]);

    if (!senhaRecuperada)
    {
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

            <div>
                <button type="submit" disabled={!validacao()} className={style.botao}>Enviar</button>
            </div>
        </Form>

        <img src={centroEsquerdo} className={style.centroEsquerdo} alt="centroEsquerdo"/>
        <img src={inferiorDireito} className={style.inferiorDireito} alt="inferiorDireito"/>
        <img src={superiorDireito} className={style.superiorDireito} alt="superiorDireito"/>
        
    </>
    }

        return <>
        <Form className={style.pagina_conteudo} onSubmit={handleSubmit}>
            <img src={LogoAzul} className={style.logo} alt="LogoAzul"/>
            <Form.Group controlId="formSenha" className="mb-3">
                <Form.Control
                    type="password"
                    className={style.input}
                    maxLength={200}
                    name="senha"
                    placeholder="Nova senha"
                    value={novaSenha}
                    onChange={(e) => setNovaSenha(e.target.value)}
                    required />
            </Form.Group>

            <div>
                <button type="submit" disabled={!validacao()} className={style.botao}>Enviar</button>
            </div>
        </Form>

        <img src={centroEsquerdo} className={style.centroEsquerdo} alt="centroEsquerdo"/>
        <img src={inferiorDireito} className={style.inferiorDireito} alt="inferiorDireito"/>
        <img src={superiorDireito} className={style.superiorDireito} alt="superiorDireito"/>
        
    </>
}

export default Esqueciasenha;