import { HTTPClient } from "./Client";

const TarefaAPI = {

    async obterTarefaAsync(tarefaId) {
        try {
            const response = await HTTPClient.get(`/Tarefa/Obter/${tarefaId}`);
            return response.data;
        }
        catch (error) {
            console.error("Erro ao obter tarefa:", error);
            throw error;
        }
    },

    async listarTarefaAsync(ativos) {
        try {
            const response = await HTTPClient.get(`/Tarefa/Listar?ativos=${ativos}`);
            return response.data;
        }
        catch (error) {
            console.error("Erro ao listar tarefas:", error);
            throw error;
        }
    },

    async criarTarefaAsync(nome, usuarioId) {
        try {
            const tarefaCriar = {
                Nome: nome,
                Completa: false,
            };
            const response = await HTTPClient.post(`/Tarefa/Criar`, tarefaCriar);
            return response.data;
        }
        catch (error) {
            console.error("Erro ao criar tarefa:", error);
            throw error;
        }
    },

    async atualizarTarefaAsync(id, nome) {
        try {
            const tarefaAtualizar = {
                ID: id,
                Nome: nome,
                Completa: false,
            };
            const response = await HTTPClient.put(`/Tarefa/Atualizar`, tarefaAtualizar)
            return response.data;
        }
        catch (error) {
            console.error("Erro ao atualizar tarefa: ", error);
            throw error;
        }
    },

    async deletarTarefaAsync(tarefaId) {
        try {
            const response = await HTTPClient.delete(`/Tarefa/Deletar/${tarefaId}`);
            return response.data;
        }
        catch (error) {
            console.error("Erro ao deletar tarefa:", error);
            throw error;
        }
    },

    async deletarTarefasPorUsuarioAsync(usuarioId) {
        try {
            const response = await HTTPClient.delete(`/Tarefa/DeletarPorUsuario/${usuarioId}`);
            return response.data;
        }
        catch (error) {
            console.error("Erro ao deletar tarefas do usuário:", error);
            throw error;
        }
    },

    async listarTarefasPorUsuarioAsync(usuarioId) {
        try {
            const response = await HTTPClient.get(`/Tarefa/ListarPorUsuario/${usuarioId}`);
            return response.data;
        }
        catch (error) {
            console.error("Erro ao listar tarefas do usuário:", error);
            throw error;
        }
    },

    async completarTarefaAsync(tarefaId) {
        try {
            const response = await HTTPClient.put(`/Tarefa/Completar/${tarefaId}`);
            return response.data;
        }
        catch (error) {
            console.error("Erro ao completar tarefa:", error);
            throw error;
        }
    },

}
export default TarefaAPI;