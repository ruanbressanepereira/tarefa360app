import { SideBar } from "../../Components/SideBar/SideBar";
import { TopBar } from "../../Components/TopBar/TopBar";
import { Button } from "react-bootstrap"
import style from "./Home.module.css";
import { useNavigate } from "react-router-dom";

export function Home() {

    const navegar = useNavigate()

    function handleNavegarAPaginaLogin ()
    {
        navegar("/login")
    }

    return (
        <div className={style.conteudo}>
            <SideBar>
                <TopBar>
                    <div className={style.pagina_conteudo}>
                        <Button variant="warning" type="button" onClick={() => {handleNavegarAPaginaLogin}}>Entrar</Button>
                    </div>
                </TopBar>
            </SideBar>
        </div>
    )
}