import { Children } from "react";
import { useNavigate } from "react-router-dom";

function RouteLogin ()
{
    const navigate = useNavigate()
    
    const usuario = JSON.parse(localStorage.getItem("Usuario"));

    if (!usuario || !usuario.email || !usuario.id)
    {
        navigate("/login")
        return <p>Redirecionando a página login...</p>
    }
    
    return Children;
}