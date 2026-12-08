import style from "./SideBar.module.css";
import Logo from "../../Assets/LogoBranco.png";
import { SideBarItem } from "../SideBarItem/SideBarItem";
import { MdGroup } from "react-icons/md";
import { BsCardChecklist } from "react-icons/bs";
import { PiChartBarHorizontal } from "react-icons/pi";
import { MdFolder } from "react-icons/md";


export function SideBar({children}) {
    return (
        <div>
            <div className={style.sidebar_conteudo}>
                <div className={style.sidebar_header}>
                    <img src={Logo} alt="Logo-Tarefa-360" className={style.logo}/>

                    <hr className={style.linha}/>
                </div>

                <div className={style.sidebar_corpo}>
                    <SideBarItem texto="Usuarios" link="/usuarios" logo={<MdGroup />} />
                    <SideBarItem texto="Tarefas" link="/tarefas" logo={<BsCardChecklist />} />
                    <SideBarItem texto="Projetos" link="/projetos" logo={<MdFolder />} />
                    <SideBarItem texto="Historias" link="/historias" logo={<PiChartBarHorizontal />} />
                </div>
            </div>
            <div className={style.pagina_conteudo}>
                {children}
            </div>
        </div>
    )
}