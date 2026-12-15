import { HTTPClient } from "./Client"

const TarefaAPI = {

    async obterTarefaAsync(tarefaId) {
        try {
            const response = await HTTPClient.get(`/Tarefa/Obter/${tarefaId}`)
            return response.data
        }
        catch (error) {
            console.error("Erro ao obter tarefa:", error)
            throw error
        }
    },

    async listarTarefaAsync(ativos) {
        try {
            const response = await HTTPClient.get(`/Tarefa/Listar?ativos=${ativos}`)
            return response.data
        }
        catch (error) {
            console.error("Erro ao listar tarefas:", error)
            throw error
        }
    },
    async listarTiposTarefaAsync() {
        try {
            const response = await HTTPClient.get(`/Tarefa/ListarTiposTarefa`)
            return response.data
        }
        catch (error) {
            console.error("Erro ao listar tipos de tarefas:", error)
            throw error
        }
    },

    async criarTarefaAsync(nome, descricao, usuarioId, sprintId, historiaId, projetoId, tipo) {
        try {
            const tarefaCriar = {
                Nome: nome,
                Descricao: descricao,
                UsuarioId: usuarioId,
                SprintId: sprintId,
                HistoriaId: historiaId,
                ProjetoId: projetoId,
                Tipo: tipo
            }
            const response = await HTTPClient.post(`/Tarefa/Criar`, tarefaCriar)
            return response.data
        }
        catch (error) {
            console.error("Erro ao criar tarefa:", error)
            throw error
        }
    },

    async atualizarTarefaAsync(id, nome, descricao, usuarioId, sprintId, historiaId, projetoId, tipo) {
        try {
            const tarefaAtualizar = {
                Id: id,
                Nome: nome,
                Descricao: descricao,
                UsuarioId: usuarioId,
                SprintId: sprintId,
                HistoriaId: historiaId,
                ProjetoId: projetoId,
                Tipo: tipo
            }
            const response = await HTTPClient.put(`/Tarefa/Atualizar`, tarefaAtualizar)
            return response.data
        }
        catch (error) {
            console.error("Erro ao atualizar tarefa: ", error)
            throw error
        }
    },

    async deletarTarefaAsync(tarefaId) {
        try {
            const response = await HTTPClient.delete(`/Tarefa/Deletar/${tarefaId}`)
            return response.data
        }
        catch (error) {
            console.error("Erro ao deletar tarefa:", error)
            throw error
        }
    },

    async completarTarefaAsync(tarefaId) {
        try {
            const response = await HTTPClient.put(`/Tarefa/Completar/${tarefaId}`)
            return response.data
        }
        catch (error) {
            console.error("Erro ao completar tarefa:", error)
            throw error
        }
    },

    async reabrirTarefaAsync(tarefaId) {
        try {
            const response = await HTTPClient.put(`/Tarefa/Reabrir/${tarefaId}`)
            return response.data
        }
        catch (error) {
            console.error("Erro ao reabrir tarefa:", error)
            throw error
        }
    },

    async listarTarefasPorHistoriaAsync(historiaId) {
        try {
            const response = await HTTPClient.get(`/Tarefa/ListarPorHistoria/${historiaId}`)
            return response.data
        }
        catch (error) {
            console.error("Erro ao listar tarefas:", error)
            throw error
        }
    },
    async listarTarefasPorSprintAsync(sprintId) {
        try {
            const response = await HTTPClient.get(`/Tarefa/ListarPorSprint/${sprintId}`)
            return response.data
        } catch (error) {
            console.error("Erro ao listar tarefas: ", error)
            throw error
        }
    }

}
export default TarefaAPI