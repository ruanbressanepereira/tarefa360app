import { SideBar } from "../../Components/SideBar/SideBar";
import { TopBar } from "../../Components/TopBar/TopBar";
import { Button } from "react-bootstrap"
import style from "./Home.module.css";
import { useNavigate } from "react-router-dom";

export function Home() {

    const navegar = useNavigate()
    const usuario = JSON.parse(localStorage.getItem("Usuario"));

    if (usuario === undefined || usuario === null) {
        return <div className={style.pagina_conteudo}>
            <Button variant="warning" type="button" onClick={() => { handleNavegarAPaginaLogin }}>Entrar</Button>
        </div>
    }

    if (usuario.id === undefined || usuario.id === null || usuario.id === 0) {
        return <div className={style.pagina_conteudo}>
            <Button variant="warning" type="button" onClick={() => { handleNavegarAPaginaLogin }}>Entrar</Button>
        </div>
    }

    if (usuario.email === undefined || usuario.email === "") {
        return <div className={style.pagina_conteudo}>
            <Button variant="warning" type="button" onClick={() => { handleNavegarAPaginaLogin }}>Entrar</Button>
        </div>
    }

    function handleNavegarAPaginaLogin() {
        navegar("/login")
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