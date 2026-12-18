import Table from "react-bootstrap/esm/Table";
import { Link } from "react-router-dom";
import { SideBar } from "../../../Components/SideBar/SideBar";
import { TopBar } from "../../../Components/TopBar/TopBar";
import style from "./Tarefas.module.css";
import { MdEdit, MdDelete, MdClose } from "react-icons/md";
import { useEffect, useState } from "react";
import TarefaAPI from "../../../Services/TarefaAPI";
import HistoriaAPI from "../../../Services/HistoriaAPI";
import SprintsAPI from "../../../Services/SprintsAPI";
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import { Form } from "react-bootstrap";

export function Tarefas() {
  const [historias, setHistorias] = useState([]);
  const [tarefaHistoria, setTarefaHistoria] = useState("");
  const [sprints, setSprints] = useState([]);
  const [tarefaSprint, setTarefaSprint] = useState("");
  const [tarefas, setTarefas] = useState([]);
  const [busca, setBusca] = useState("");
  const [mostrarModal, setMostrarModal] = useState(false);
  const [tarefaSelecionada, setTarefaSelecionada] = useState(null);
  const [tarefasFiltradas, setTarefasFiltradas] = useState([])
  const tarefaBusca = tarefasFiltradas.filter((t) => t.nome.toLowerCase().includes(busca.trim().toLowerCase()))

  const handleClickDeletarTarefa = (tarefa) => {
    setTarefaSelecionada(tarefa);
    setMostrarModal(true);
  };

  const handleDeletarTarefa = async () => {
    try {
      await TarefaAPI.deletarTarefaAsync(tarefaSelecionada.id);
      setTarefas(tarefas.filter((u) => u.id !== tarefaSelecionada.id));
      setTarefasFiltradas(tarefasFiltradas.filter((u) => u.id !== tarefaSelecionada.id))
    } catch (error) {
      console.error("Erro ao deletar tarefa:", error);
    } finally {
      handleFecharModal();
    }
  };

  const handleFecharModal = () => {
    setMostrarModal(false);
    setTarefaSelecionada(null);
  };

  const handleFiltrar = (sprintId, historiaId) => {
    const sprintSelecionada = Number(sprintId);
    const historiaSelecionada = Number(historiaId);

    const tarefasFiltradas = tarefas.filter((tarefa) => {
      const correspondeSprint =
        sprintSelecionada > 0
          ? Number(tarefa.sprintId) === sprintSelecionada
          : true;
      const correspondeHistoria =
        historiaSelecionada > 0
          ? Number(tarefa.historiaId) === historiaSelecionada
          : true;

      return correspondeSprint && correspondeHistoria;
    });

    setTarefasFiltradas(tarefasFiltradas);
  };

  async function carregarTarefas() {
    try {
      const listaTarefas = await TarefaAPI.listarTarefaAsync(true);
      setTarefas(listaTarefas);
      setTarefasFiltradas(listaTarefas);
    } catch (error) {
      console.error("Erro ao carregar tarefas:", error);
    }
  }

  useEffect(() => {
    async function carregarHistorias() {

      try {
        const listaHistorias = await HistoriaAPI.ListarTodasHistorias(true);
        setHistorias(listaHistorias ?? []);
      } catch (error) {
        console.error("Erro ao carregar histórias:", error);
      }
    }

    async function carregarSprints() {
      try {
        const listaSprints = await SprintsAPI.listarAsync(true);
        setSprints(listaSprints);
      } catch (error) {
        console.error("Erro ao carregar sprints:", error);
      }
    }

    carregarSprints();
    carregarTarefas();
    carregarHistorias();
  }, []);

  return (
    <SideBar>
      <TopBar>
        <div className={style.pagina_conteudo}>
          <div className={style.pagina_cabecalho}>
            <h3>Tarefas</h3>
            <div className={style.cabecalho_acoes}>
              <Form.Select className={style.filtro_sprints}
                value={tarefaSprint}
                onChange={(e) => {
                  const sprintId = e.target.value;
                  setTarefaSprint(sprintId);
                  handleFiltrar(sprintId, tarefaHistoria);
                }}
              >
                <option value="">Sprint</option>
                {sprints.map((p) => (
                  <option key={p.id} value={p.id}>{p.nome}</option>
                ))}
              </Form.Select>
              <Form.Select className={style.filtro_historia}
                value={tarefaHistoria}
                onChange={(e) => {
                  const historiaId = e.target.value;
                  setTarefaHistoria(historiaId);
                  handleFiltrar(tarefaSprint, historiaId);
                }}
              >
                <option value="">História</option>
                {historias.map((p) => (
                  <option key={p.id} value={p.id}>{p.nome}</option>
                ))}
              </Form.Select>
              <Link to="/tarefa/nova" className={style.botao_novo}>
                + Nova
              </Link>
            </div>
          </div>

          <Form className={style.campo_busca}>
            <Form.Group>
              <Form.Control
                type="text"
                placeholder="Nome da tarefa"
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
              />

              {busca && (
                <button
                  type="button"
                  className={style.botao_limpar}
                  onClick={() => setBusca("")}
                  aria-label="Limpar busca"
                >
                  <MdClose />
                </button>
              )}
            </Form.Group>

          </Form>

          <div className={style.tabela}>
            <Table responsive>
              <thead className={style.tabela_cabecalho}>
                <tr>
                  <th className={style.coluna3x3}>Nome</th>
                  <th className={style.coluna3x3}>Responsável</th>
                  <th className={style.coluna3x3}>Ações</th>
                </tr>
              </thead>
              <tbody className={style.tabela_corpo}>
                {tarefaBusca.map((tarefa) => (
                  <tr key={tarefa.id}>
                    <td className={style.coluna3x3}>{tarefa.nome}</td>
                    <td className={style.coluna3x3}>{tarefa.usuarioEmail}</td>
                    <td className={style.coluna3x3}>
                      <Link
                        to="/tarefa/editar"
                        state={tarefa.id}
                        className={style.botao_editar}
                      >
                        <MdEdit />
                      </Link>
                      <button
                        onClick={() => handleClickDeletarTarefa(tarefa)}
                        className={style.botao_deletar}
                      >
                        <MdDelete />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>

          <Modal show={mostrarModal} onHide={handleFecharModal}>
            <Modal.Header closeButton>
              <Modal.Title>Confirmar</Modal.Title>
            </Modal.Header>

            <Modal.Body>
              Tem certeza que deseja deletar a tarefa {tarefaSelecionada?.nome}?
            </Modal.Body>

            <Modal.Footer>
              <Button variant="secondary" onClick={handleFecharModal}>
                Cancelar
              </Button>
              <Button variant="danger" onClick={handleDeletarTarefa}>
                Deletar
              </Button>
            </Modal.Footer>
          </Modal>
        </div>
      </TopBar>
    </SideBar>
  );
}