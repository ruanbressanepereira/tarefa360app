import { Children, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function RouteLogin({children}) {
    const navigate = useNavigate()

    const usuario = JSON.parse(localStorage.getItem("Usuario"));

    useEffect(() => {
        if (!usuario || !usuario.email || !usuario.id) {
            navigate("/login");
        }
        console.log(usuario);
    })

    if (!usuario || !usuario.email || !usuario.id) {
        return <p>Redirecionando a página login...</p>
    }

    return <>{children}</>;
}

export default RouteLogin;