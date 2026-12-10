import { Children } from "react";
import { useNavigate } from "react-router-dom";

function RouteLogin ()
{
    const navigate = useNavigate()
    
    const usuario = JSON.parse(localStorage.getItem("Usuario"));

    if (usuario === undefined || usuario === null)
    {
        navigate("/login")
        return <p>Redirecionando a página login...</p>
    }
    
    if (usuario.email === undefined || usuario.email === "" || usuario.email === null)
    {
        navigate("/login")
        return <p>Redirecionando a página login...</p>
    }

    if (usuario.id === 0 || usuario.id === null || usuario.id === undefined)
    {
        navigate("/login")
        return <p>Redirecionando a página login...</p>
    }
    return Children;
}