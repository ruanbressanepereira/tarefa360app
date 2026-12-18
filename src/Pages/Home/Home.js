import { SideBar } from "../../Components/SideBar/SideBar";
import { TopBar } from "../../Components/TopBar/TopBar";
import { Button } from "react-bootstrap"
import style from "./Home.module.css";
import { useNavigate } from "react-router-dom";
import centroEsquerdo from "../../Assets/centroEsquerdo.png"
import inferiorDireito from "../../Assets/inferiorDireito.png";
import superiorDireito from "../../Assets/superiorDireito.png"
import { useEffect } from "react";

export function Home() {

    const navigate = useNavigate()
    const usuario = JSON.parse(localStorage.getItem("Usuario"));

    function handleNavegarAPaginaLogin() {
        navigate("/login")
    }

    useEffect( () => {
        if (usuario && usuario.id && usuario.email)
        {
            navigate("/usuarios");
        }
    }, []
    )

    return <div>
        <div className={style.pagina_conteudo}>
            <div>
            <button className={style.botao} variant="warning" onClick={() => { handleNavegarAPaginaLogin() }}>Entrar</button>
            </div>
        </div>
        <img src={centroEsquerdo} className={style.centroEsquerdo} />
        <img src={inferiorDireito} className={style.inferiorDireito} />
        <img src={superiorDireito} className={style.superiorDireito} />
    </div>
}