import style from "./Home.module.css";
import { useNavigate } from "react-router-dom";
import centroEsquerdo from "../../Assets/centroEsquerdo.png"
import inferiorDireito from "../../Assets/inferiorDireito.png";
import superiorDireito from "../../Assets/superiorDireito.png"
import { useEffect } from "react";

export function Home() {

    const navigate = useNavigate();

    function handleNavegarAPaginaLogin() {
        navigate("/login");
    }

    useEffect(() => {
        const usuario = JSON.parse(localStorage.getItem("Usuario"));

        if (usuario && usuario.id && usuario.email) {
            navigate("/usuarios");
        }
    }, [navigate]);

    return <div>
        <div className={style.pagina_conteudo}>
            <div>
                <button className={style.botao} variant="warning" onClick={() => { handleNavegarAPaginaLogin() }}>Entrar</button>
            </div>
        </div>
        <img src={centroEsquerdo} className={style.centroEsquerdo} alt="centroEsquerdo" />
        <img src={inferiorDireito} className={style.inferiorDireito} alt="inferiorDireito" />
        <img src={superiorDireito} className={style.superiorDireito} alt="superiorDireito" />
    </div>
}