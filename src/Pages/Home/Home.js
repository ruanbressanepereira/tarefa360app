import { SideBar } from "../../Components/SideBar/SideBar";
import { TopBar } from "../../Components/TopBar/TopBar";
import { Button } from "react-bootstrap"
import style from "./Home.module.css";
import { useNavigate } from "react-router-dom";

export function Home() {

    const navigate = useNavigate()
    const usuario = JSON.parse(localStorage.getItem("Usuario"));

    if (!usuario || !usuario.email || !usuario.id) {
        return <div className={style.pagina_conteudo}>
            <Button className={style.botao} variant="warning" type="button" onClick={() => { handleNavegarAPaginaLogin() }}>Entrar</Button>
        </div>
    }

    function handleNavegarAPaginaLogin() {
        navigate("/login")
    }

    return (
        <div className={style.conteudo}>
            <SideBar>
                <TopBar>
                    <div className={style.pagina_conteudo}>
                        <h3>Home</h3>
                    </div>
                </TopBar>
            </SideBar>
        </div>
    )
}