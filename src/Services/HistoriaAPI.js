import { HTTPClient } from "./Client";

const HistoriaAPI = {
    async ListarHistorias (projetoId)
    {
        const response = await HTTPClient.get(`historia/Listar/${projetoId}`)
        return response.data;
    },

    async ListarEstadosValidos ()
    {
        const response = await HTTPClient.get(`historia/listarestados`);
        return response.data;
    },

    async ListarHistoriasInativas (projetoId)
    {
        const response = await HTTPClient.get(`historia/ListarInativo/${projetoId}`)
        return response.data;
    },

    async ListarTodasHistorias (Ativo)
    {
        const response = await HTTPClient.get(`historia/ListarTodas/${Ativo}`)
        return response.data;
    },

    async ObterHistoria (Id)
    {
        const response = await HTTPClient.get(`historia/obter/${Id}`)
        return response.data;
    },

    async DeletarHistoria (Id)
    {
        const response = await HTTPClient.delete(`Historia/Deletar/${Id}`)
        return response.data;
    },

    async AtualizarHistoria (id, nome, descricao, projetoId, estado)
    {
        const Historia = {
            Id: id,
            Nome: nome,
            Descricao: descricao,
            ProjetoId: (Number) (projetoId),
            Estado: (Number) (estado)
        }

        const response = await HTTPClient.put("Historia/atualizar", Historia);
        return response.data;
    },

    async RestaurarHistoria (Id)
    {
        const response = await HTTPClient.put(`Historia/Restaurar/${Id}`)
        return response.data;
    },

    async CriarHistoria (nome, projetoId, descricao)
    {
        const Historia = {
            Nome: nome,
            ProjetoId: projetoId,
            Descricao: descricao
        }
        const response = await HTTPClient.post(`Historia/criar`, Historia)
        return response.data;
    }
}

export default HistoriaAPI