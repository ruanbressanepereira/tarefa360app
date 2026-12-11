import style from "./TopBar.module.css";
import {Link} from "react-router-dom";
import { MdLogout } from "react-icons/md";

export function TopBar({children}) {

    function handleDeslogar ()
    {
        localStorage.removeItem("Usuario");
    }
    return (
        <div>
            <div className={style.topbar_conteudo}>
                <Link to="/login" onClick={() => (handleDeslogar())} className={style.botao_deslogar}><MdLogout /></Link>
            </div>
            <div className={style.pagina_conteudo}>
                {children}
            </div>
        </div>
    )
}