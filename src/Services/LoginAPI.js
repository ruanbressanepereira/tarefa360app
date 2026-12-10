import { HTTPClient } from "./Client";

const LoginAPI = {
    async FazerLogin(email, senha)
    {
        const Itens = {
            Email: email,
            Senha: senha
        }
        const response = await HTTPClient.post("/login", Itens);
        return response.data;
    }
}

export default LoginAPI;