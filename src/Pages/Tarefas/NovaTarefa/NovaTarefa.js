import { useState, useEffect } from "react";
import { SideBar } from "../../../Components/SideBar/SideBar";
import { TopBar } from "../../../Components/TopBar/TopBar";
import style from "./NovaTarefa.module.css";
import { useNavigate } from "react-router-dom";
import TarefaAPI from "../../../Services/TarefaAPI";
import ProjetoAPI from "../../../Services/ProjetoAPI";
import HistoriaAPI from "../../../Services/HistoriaAPI";
import SprintsAPI from "../../../Services/SprintsAPI";
import UsuarioAPI from "../../../Services/UsuarioAPI";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import { IoMdSave } from "react-icons/io";
import { MdClose } from "react-icons/md";

export function NovaTarefa() {
  const [nome, setNome] = useState("");
  const navigate = useNavigate();
  const [projetos, setProjetos] = useState([]);
  const [projetoId, setProjetoId] = useState("");
  const [historias, setHistorias] = useState([]);
  const [historiaId, setHistoriaId] = useState("");
  const [sprints, setSprints] = useState([]);
  const [sprintId, setSprintId] = useState("");
  const [descricao, setDescricao] = useState("");
  const [usuarios, setUsuarios] = useState([]);
  const [usuarioId, setUsuarioId] = useState("");
  const [tiposTarefas, setTiposTarefas] = useState([]);
  const [tipoTarefaId, setTipoTarefaId] = useState("");
  const [concluida, setConcluida] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isFormValid()) return;

    try {
      const tarefaId = await TarefaAPI.criarTarefaAsync(
        nome.trim(),
        descricao.trim(),
        Number(usuarioId),
        Number(sprintId),
        Number(historiaId),
        Number(projetoId),
        Number(tipoTarefaId),
      );
      if (concluida) {
        await TarefaAPI.completarTarefaAsync(tarefaId);
      } else {
        await TarefaAPI.reabrirTarefaAsync(tarefaId);
      }
      navigate("/tarefas");
    } catch (error) {
      console.error("Erro ao criar tarefa:", error);
    }
  };

  useEffect(() => {
    async function carregarProjetos() {
      try {
        const listaProjetos = await ProjetoAPI.listarAsync(true);
        setProjetos(listaProjetos ?? []);
      } catch (error) {
        console.error("Erro ao carregar projetos:", error);
      }
    }
    carregarProjetos();
  }, []);

  useEffect(() => {
    async function carregarHistorias() {
      if (!projetoId) {
        setHistorias([]);
        return;
      }

      try {
        const listaHistorias = await HistoriaAPI.ListarHistorias(projetoId);
        setHistorias(listaHistorias ?? []);
      } catch (error) {
        console.error("Erro ao carregar histórias:", error);
      }
    }
    carregarHistorias();
  }, [projetoId]);

  useEffect(() => {
    async function carregarSprints() {
      if (!projetoId) {
        setSprints([]);
        return;
      }

      try {
        const listaSprints = await SprintsAPI.listarAsync(true);
        const sprintsFiltradas = (listaSprints ?? []).filter(
          (sprint) => sprint.projetoId === Number(projetoId),
        );
        setSprints(sprintsFiltradas);
      } catch (error) {
        console.error("Erro ao carregar sprints:", error);
      }
    }
    carregarSprints();
  }, [projetoId]);

  useEffect(() => {
    async function carregarUsuarios() {
      try {
        const listaUsuarios = await UsuarioAPI.listarAsync(true);
        setUsuarios(listaUsuarios ?? []);
      } catch (error) {
        console.error("Erro ao carregar usuários:", error);
      }
    }
    carregarUsuarios();
  }, []);

  useEffect(() => {
    async function carregarTiposTarefas() {
      try {
        const listaTiposTarefas = await TarefaAPI.listarTiposTarefaAsync();
        setTiposTarefas(listaTiposTarefas ?? []);
      } catch (error) {
        console.error("Erro ao carregar tipos de tarefa:", error);
      }
    }
    carregarTiposTarefas();
  }, []);

  const isFormValid = () => {
    return (
      nome.trim() !== "" &&
      projetoId !== "" &&
      historiaId !== "" &&
      sprintId !== "" &&
      descricao !== "" &&
      usuarioId !== "" &&
      tipoTarefaId !== ""
    );
  };

  return (
    <SideBar>
      <TopBar>
        <div className={style.pagina_conteudo}>
          <h3>Nova Tarefa</h3>
          <Form onSubmit={handleSubmit}>
            <Form.Group controlId="formNome" className="mb-3">
              <Form.Label>Nome</Form.Label>
              <div className={style.campo_icone}>
                <Form.Control
                  type="text"
                  placeholder="Digite o nome da tarefa"
                  name="nome"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  required
                />

                {nome && (
                  <button
                    type="button"
                    className={style.botao_limpar}
                    onClick={() => setNome("")}
                    aria-label="Limpar nome"
                  >
                    <MdClose />
                  </button>
                )}
              </div>
            </Form.Group>

            <Form.Group controlId="formProjeto" className="mb-3">
              <Form.Label>Projeto</Form.Label>
              <Form.Control
                as="select"
                name="projetoId"
                value={projetoId}
                onChange={(e) => setProjetoId(e.target.value)}
                required
              >
                <option value="">Projeto</option>
                {projetos.map((projeto) => (
                  <option key={projeto.id} value={projeto.id}>
                    {projeto.nome}
                  </option>
                ))}
              </Form.Control>
            </Form.Group>

            <div className={style.pagina_coluna1}>
              <Form.Group controlId="formHistoria" className="mb-3">
                <Form.Label>História</Form.Label>
                <Form.Control
                  as="select"
                  name="historiaId"
                  value={historiaId}
                  onChange={(e) => setHistoriaId(e.target.value)}
                  required
                >
                  <option value="">Selecione a história</option>
                  {historias.map((historia) => (
                    <option key={historia.id} value={historia.id}>
                      {historia.nome}
                    </option>
                  ))}
                </Form.Control>
              </Form.Group>
              <Form.Group controlId="formSprint" className="mb-3">
                <Form.Label>Sprint</Form.Label>
                <Form.Control
                  as="select"
                  minLength={3}
                  maxLength={100}
                  name="sprintId"
                  value={sprintId}
                  onChange={(e) => setSprintId(e.target.value)}
                  required
                >
                  <option value="">Selecione a sprint</option>
                  {sprints.map((sprint) => (
                    <option key={sprint.id} value={sprint.id}>
                      {sprint.nome}
                    </option>
                  ))}
                </Form.Control>
              </Form.Group>
            </div>

            <Form.Group controlId="formDescricao" className="mb-3">
              <Form.Label>Descrição</Form.Label>
              <div className={style.campo_icone}>
                <Form.Control
                  as="textarea"
                  rows={3}
                  maxLength={500}
                  placeholder="Digite a descrição da tarefa"
                  name="descricao"
                  value={descricao}
                  onChange={(e) => setDescricao(e.target.value)}
                />

                {descricao && (
                  <button
                    type="button"
                    className={style.botao_limpar}
                    onClick={() => setDescricao("")}
                    aria-label="Limpar nome"
                  >
                    <MdClose />
                  </button>
                )}
              </div>
            </Form.Group>

            <div className={style.pagina_coluna2}>
              <Form.Group controlId="formTipoUsuario" className="mb-3">
                <Form.Label>Tipo da tarefa</Form.Label>
                <Form.Control
                  as="select"
                  name="tipoTarefaId"
                  value={tipoTarefaId}
                  onChange={(e) => setTipoTarefaId(e.target.value)}
                  required
                >
                  <option value="">Selecione o tipo da tarefa</option>
                  {tiposTarefas.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.nome}
                    </option>
                  ))}
                </Form.Control>
              </Form.Group>

              <Form.Group controlId="formUsuario" className="mb-3">
                <Form.Label>Usuario</Form.Label>
                <Form.Control
                  as="select"
                  name="usuarioId"
                  value={usuarioId}
                  onChange={(e) => setUsuarioId(e.target.value)}
                  required
                >
                  <option value="">Selecione o usuário</option>
                  {usuarios.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.nome}
                    </option>
                  ))}
                </Form.Control>
              </Form.Group>
            </div>
            
            <Form.Group controlId="formConcluida" className={"mb-3"}>
              <Form.Check
                type="switch"
                label="Concluída"
                checked={concluida}
                onChange={(e) => setConcluida(e.target.checked)}
              />
            </Form.Group>
            <Button variant="primary" type="submit" disabled={!isFormValid()}>
              <IoMdSave /> Salvar
            </Button>
          </Form>
        </div>
      </TopBar>
    </SideBar>
  );
}
