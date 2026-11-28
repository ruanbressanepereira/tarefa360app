import stylem from "./TopBar.module.css";
import {Link} from "react-router-dom";
import { MdLogout } from "react-icons/md";

export function TopBar({children}) {
    return (
        <div>
            <div className={stylem.topbar_conteudo}>
                <Link to="/login" className={stylem.botao_deslogar}><MdLogout /></Link>

            </div>
            <div className={stylem.pagina_conteudo}>
                {children}
            </div>
        </div>
    )
}