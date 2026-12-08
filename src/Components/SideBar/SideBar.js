import style from "./SideBar.module.css";
import Logo from "../../Assets/LogoBranco.png";
import { SideBarItem } from "../SideBarItem/SideBarItem";
import { MdOutlineInbox } from "react-icons/md";
import { PiChartBarHorizontal } from "react-icons/pi";
import { LuFileCheck, LuRotateCcw, LuUsers } from "react-icons/lu";
import { FaArrowsRotate } from "react-icons/fa6";



export function SideBar({ children }) {
    return (
        <div>
            <div className={style.sidebar_conteudo}>
                <div className={style.sidebar_header}>
                    <img src={Logo} alt="Logo-Tarefa-360" className={style.logo} />

                    <hr className={style.linha} />
                </div>

                <div className={style.sidebar_corpo}>
                    <SideBarItem texto="Usuarios" link="/usuarios" logo={<LuUsers />} />
                    <SideBarItem texto="Projetos" link="/projetos" logo={<MdOutlineInbox />} />
                    <SideBarItem texto="Historias" link="/historias" logo={<PiChartBarHorizontal />} />
                    <SideBarItem texto="Tarefas" link="/tarefas" logo={<LuFileCheck />} />
                    <SideBarItem texto="Sprints" link="/sprints" logo={<FaArrowsRotate />} />
                </div>
            </div>
            <div className={style.pagina_conteudo}>
                {children}
            </div>
        </div>
    )
}