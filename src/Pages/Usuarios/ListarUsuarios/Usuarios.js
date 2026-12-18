import Table from "react-bootstrap/esm/Table";
import { Link } from "react-router-dom";
import { SideBar } from "../../../Components/SideBar/SideBar";
import { TopBar } from "../../../Components/TopBar/TopBar";
import style from "./Usuarios.module.css";
import { MdEdit, MdDelete, MdClose } from "react-icons/md";
import { useEffect, useState } from "react";
import UsuarioAPI from "../../../Services/UsuarioAPI";
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import { Form } from "react-bootstrap";

export function Usuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [busca, setBusca] = useState("");
  const [mostrarModal, setMostrarModal] = useState(false);
  const [usuarioSelecionado, setUsuarioSelecionado] = useState(null);

  const usuariosFiltrados = usuarios.filter((usuario) =>
    usuario.nome.toLowerCase().includes(busca.trim().toLowerCase()),
  );

  const handleClickDeletar = (usuario) => {
    setUsuarioSelecionado(usuario);
    setMostrarModal(true);
  };

  const handleDeletar = async () => {
    try {
      await UsuarioAPI.deletarAsync(usuarioSelecionado.id);
      setUsuarios(usuarios.filter((u) => u.id !== usuarioSelecionado.id));
    } catch (error) {
      console.error("Erro ao deletar usuário:", error);
    } finally {
      handleFecharModal();
    }
  };

  const handleFecharModal = () => {
    setMostrarModal(false);
    setUsuarioSelecionado(null);
  };

  async function carregarUsuarios() {
    try {
      const listaUsuarios = await UsuarioAPI.listarAsync(true);
      setUsuarios(listaUsuarios);
    } catch (error) {
      console.error("Erro ao carregar usuários:", error);
    }
  }

  useEffect(() => {
    carregarUsuarios();
  }, []);

  return (
    <SideBar>
      <TopBar>
        <div className={style.pagina_conteudo}>
          <div className={style.pagina_cabecalho}>
            <h3>Usuários</h3>
            <Link to="/usuario/novo" className={style.botao_novo}>
              + Novo
            </Link>
          </div>

          <Form className={style.campo_busca}>
            <Form.Group>
              <Form.Control
                type="text"
                placeholder="Nome do usuário"
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
              />

              {busca && (
                <button
                  type="button"
                  className={style.botao_limpar}
                  onClick={() => setBusca("")}
                  aria-label="Limpar nome"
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
                  <th className={style.coluna3x3}>E-mail</th>
                  <th className={style.coluna3x3}>Ações</th>
                </tr>
              </thead>
              <tbody className={style.tabela_corpo}>
                {usuariosFiltrados.map((usuario) => (
                  <tr key={usuario.id}>
                    <td className={style.coluna3x3}>{usuario.nome}</td>
                    <td className={style.coluna3x3}>{usuario.email}</td>
                    <td className={style.coluna3x3}>
                      <div className={style.botoes}>
                        <Link
                          to="/usuario/editar"
                          state={usuario.id}
                          className={style.botao_editar}
                        >
                          <MdEdit />
                        </Link>
                        <button
                          onClick={() => handleClickDeletar(usuario)}
                          className={style.botao_deletar}
                        >
                          <MdDelete />
                        </button>
                      </div>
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
              Tem certeza que deseja deletar o usuário{" "}
              {usuarioSelecionado?.nome}?
            </Modal.Body>

            <Modal.Footer>
              <Button variant="secondary" onClick={handleFecharModal}>
                Cancelar
              </Button>
              <Button variant="danger" onClick={handleDeletar}>
                Deletar
              </Button>
            </Modal.Footer>
          </Modal>
        </div>
      </TopBar>
    </SideBar >
  );
}