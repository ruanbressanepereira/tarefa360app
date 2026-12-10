import { useState, useEffect } from "react";
import { SideBar } from "../../../Components/SideBar/SideBar";
import { TopBar } from "../../../Components/TopBar/TopBar";
import style from "./NovaTarefa.module.css";
import { useNavigate } from "react-router-dom";
import TarefaAPI from "../../../Services/TarefaAPI";
import ProjetoAPI from "../../../Services/ProjetoAPI";
import HistoriaAPI from "../../../Services/HistoriaAPI";
import SprintsAPI from "../../../Services/SprintsAPI";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import { IoMdSave } from "react-icons/io";

export function NovaTarefa() {
  const [nome, setNome] = useState("");
  const navigate = useNavigate();
  const [projetos, setProjetos] = useState([]);
  const [projetoId, setProjetoId] = useState("");
  const [historias, setHistorias] = useState([]);
  const [historiaId, setHistoriaId] = useState("");
  const [sprints, setSprints] = useState([]);
  const [sprintId, setSprintId] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isFormValid()) return;

    try {
      await TarefaAPI.criarTarefaAsync(
        nome.trim(),
        undefined,
        undefined,
        Number(sprintId),
        Number(historiaId),
        Number(projetoId),
      );
      navigate("/tarefas");
    } catch (error) {
      console.error("Erro ao criar tarefa:", error);
    }
  };
  useEffect(() => {
    async function carregar() {
      try {
        const listaProjetos = await ProjetoAPI.listarAsync(true);
        setProjetos(listaProjetos ?? []);
        const listaHistorias = await HistoriaAPI.ListarHistorias(projetoId);
        setHistorias(listaHistorias ?? []);
        const listaSprints = await SprintsAPI.ListarSprints(true);
        const sprintsFiltradas = (listaSprints ?? []).filter(
          (sprint) => sprint.projetoId === Number(projetoId),
        );
        setSprints(sprintsFiltradas);
      } catch (error) {
        console.error("Erro ao carregar projetos:", error);
      }
    }
    carregar();
  }, [projetoId, historiaId, sprintId]);

  const isFormValid = () => {
    return (
      nome.trim() !== "" &&
      projetoId !== "" &&
      historiaId !== "" &&
      sprintId !== ""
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
              <Form.Control
                type="text"
                placeholder="Digite o nome da tarefa"
                name="nome"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                required
              />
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
                <option value="">Selecione o projeto</option>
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
            <Button variant="primary" type="submit" disabled={!isFormValid()}>
              <IoMdSave /> Salvar
            </Button>
          </Form>
        </div>
      </TopBar>
    </SideBar>
  );
}
