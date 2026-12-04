import { HTTPClient } from "./Client";

const ProjetoAPI = {
    async obterAsync(projetoId) {
        try {
            const response = await HTTPClient.get(`/Projeto/Obter/${projetoId}`);
            return response.data;
        }
        catch (error) {
            console.error("Erro ao obter projeto:", error);
            throw error;
        }
    },

    async listarAsync(ativos) {
        try {
            const response = await HTTPClient.get(`/Projeto/Listar?ativos=${ativos}`);
            return response.data;
        }
        catch (error) {
            console.error("Erro ao listar projetos:", error);
            throw error;
        }
    },

    async buscarPorNomeAsync(nome){
        try{
            const response = await HTTPClient.get(`/Projeto/BuscarPorNome/${nome}`)
            return response.data
        }
        catch(error)
        {
            console.error("Erro ao buscar nome: ", error)
            throw error
        }
    },

    async criarAsync(nome, descricao) {
        try {
            const projetoCriar = {
                Nome: nome,
                Descricao: descricao
            };
            const response = await HTTPClient.post(`/Projeto/Criar`, projetoCriar);
            return response.data;
        }
        catch (error) {
            console.error("Erro ao criar projeto:", error);
            throw error;
        }
    },

    async atualizarAsync(id, nome, descricao) {
        try {
            const projetoAtualizar = {
                Id: id,
                Nome: nome,
                Descricao: descricao
            };
            const response = await HTTPClient.put(`/Projeto/Atualizar`, projetoAtualizar);
            return response.data;
        }
        catch (error) {
            console.error("Erro ao atualizar projeto:", error);
            throw error;
        }
    },

    async deletarAsync(projetoId) {
        try {
            const response = await HTTPClient.delete(`/Projeto/Deletar/${projetoId}`);
            return response.data;
        }
        catch (error) {
            console.error("Erro ao deletar projeto:", error);
            throw error;
        }
    }
};

export default ProjetoAPI;
