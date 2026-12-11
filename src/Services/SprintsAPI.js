import { HTTPClient } from "./Client";

const SprintsAPI = {
    async obterAsync(sprintId) {
        try {
            const response = await HTTPClient.get(`/Sprints/Obter/${sprintId}`);
            return response.data;
        }
        catch (error) {
            console.error("Erro ao obter sprint:", error);
            throw error;
        }
    },

    async listarAsync(ativos) {
        try {
            const response = await HTTPClient.get(`/Sprints/Listar?ativos=${ativos}`);
            return response.data;
        }
        catch (error) {
            console.error("Erro ao listar sprints:", error);
            throw error;
        }
    },

    async buscarPorNomeAsync(nome) {
        try {
            const response = await HTTPClient.get(`/Sprints/BuscarPorNome/${nome}`)
            return response.data
        }
        catch (error) {
            console.error("Erro ao buscar nome da sprint: ", error)
            throw error
        }
    },

    async criarAsync(nome, projetoId, dataInicio, dataFim) {
        try {
            const sprintCriar = {
                Nome: nome,
                ProjetoId: projetoId,
                DataInicio: dataInicio,
                DataFim: dataFim
            };
            const response = await HTTPClient.post(`/Sprints/Criar`, sprintCriar);
            return response.data;
        }
        catch (error) {
            console.error("Erro ao criar sprint:", error);
            throw error;
        }
    },

    async atualizarAsync(id, nome, projetoId, dataInicio, dataFim) {
        try {
            const sprintAtualizar = {
                Id: id,
                Nome: nome,
                ProjetoId: projetoId,
                DataInicio: dataInicio,
                DataFim: dataFim
            };
            const response = await HTTPClient.put(`/Sprints/Atualizar`, sprintAtualizar);
            return response.data;
        }
        catch (error) {
            console.error("Erro ao atualizar sprint:", error);
            throw error;
        }
    },

    async deletarAsync(sprintId) {
        try {
            const response = await HTTPClient.delete(`/Sprints/Deletar/${sprintId}`);
            return response.data;
        }
        catch (error) {
            console.error("Erro ao deletar sprint:", error);
            throw error;
        }
    }
};

export default SprintsAPI;
