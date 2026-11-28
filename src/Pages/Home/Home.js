import { SideBar } from "../../Components/SideBar/SideBar";
import { TopBar } from "../../Components/TopBar/TopBar";
import style from "./Home.module.css";

export function Home() {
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