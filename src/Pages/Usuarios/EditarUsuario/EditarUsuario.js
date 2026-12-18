import { useLocation, useNavigate } from "react-router-dom";
import { SideBar } from "../../../Components/SideBar/SideBar";
import { TopBar } from "../../../Components/TopBar/TopBar";
import style from "./EditarUsuario.module.css";
import { useEffect, useState } from "react";
import UsuarioAPI from '../../../Services/UsuarioAPI';
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import { BsCloudCheckFill } from "react-icons/bs";
import { MdClose } from "react-icons/md"

export function EditarUsuario() {
    const location = useLocation();
    const navigate = useNavigate();

    const [id] = useState(location.state);

    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('')
    const [tipoUsuario, setTipoUsuario] = useState('');
    const [tiposUsuarios, setTiposUsuarios] = useState([]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (isFormValid()) {
            try {
                await UsuarioAPI.atualizarAsync(id, nome, email, tipoUsuario, senha);
                navigate('/usuarios')
            }
            catch {
                alert("Um erro ocorreu ao atualizar o usuário(a senha está correta?)");
            }
        } else {
            alert('Por favor, preencha todos os campos.');
        }
    };

    useEffect(() => {
        const buscarTiposUsuarios = async () => {
            try {
                const tipos = await UsuarioAPI.listarTiposUsuarioAsync();
                setTiposUsuarios(tipos);
            } catch (error) {
                console.error('Erro ao buscar tipos de usuários:', error);
            }
        };

        const buscarDadosUsuario = async () => {
            try {
                const usuario = await UsuarioAPI.obterAsync(id);
                setTipoUsuario(usuario.tipoUsuario)
                setNome(usuario.nome)
                setEmail(usuario.email)
            } catch (error) {
                console.error('Erro ao buscar dados do usuário:', error);
            }
        }

        buscarDadosUsuario();
        buscarTiposUsuarios();

    }, [id]);

    const isFormValid = () => {
        return nome && email && tipoUsuario;
    }

    return (
        <SideBar>
            <TopBar>
                <div className={style.pagina_conteudo}>
                    <h3>Editar Usuario</h3>

                    <Form onSubmit={handleSubmit}>
                        <div className={style.pagina_coluna1}>
                            <Form.Group controlId="formNome" className="mb-3">
                                <Form.Label>Nome</Form.Label>
                                <div className={style.campo_icone}>
                                    <Form.Control
                                        type="text"
                                        placeholder="Digite seu nome"
                                        name="nome"
                                        minLength={3}
                                        maxLength={100}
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

                            <Form.Group controlId="formEmail" className="mb-3">
                                <Form.Label>Email</Form.Label>
                                <div className={style.campo_icone}>

                                    <Form.Control
                                        type="email"
                                        placeholder="Digite seu email"
                                        name="email"
                                        maxLength={200}
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                    />

                                    {email && (
                                        <button
                                            type="button"
                                            className={style.botao_limpar}
                                            onClick={() => setEmail("")}
                                            aria-label="Limpar nome"
                                        >
                                            <MdClose />
                                        </button>
                                    )}
                                </div>
                            </Form.Group>
                        </div>

                        <div className={style.pagina_coluna2}>
                            <Form.Group controlId="formSenha" className="mb-3">
                                <Form.Label>Senha</Form.Label>
                                <div className={style.campo_icone}>
                                    <Form.Control
                                        type="password"
                                        placeholder="******"
                                        name="senha"
                                        maxLength={100}
                                        minLength={3}
                                        value={senha}
                                        onChange={(e) => setSenha(e.target.value)}
                                        required
                                    />
                                    {senha && (
                                        <button
                                            type="button"
                                            className={style.botao_limpar}
                                            onClick={() => setSenha("")}
                                            aria-label="Limpar nome"
                                        >
                                            <MdClose />
                                        </button>
                                    )}
                                </div>
                            </Form.Group>


                            <Form.Group controlId="formTipoUsuario" className="mb-3">
                                <Form.Label>Tipo de Usuario</Form.Label>
                                <div className={style.campo_tipoDeUsuario}>
                                    <Form.Control
                                        as="select"
                                        name="tipoUsuario"
                                        value={tipoUsuario}
                                        onChange={(e) => setTipoUsuario(e.target.value)}
                                        required
                                    >
                                        {tiposUsuarios.map((tipo) => (
                                            <option key={tipo.id} value={tipo.id}>{tipo.nome}</option>
                                        ))}
                                    </Form.Control>
                                </div>
                            </Form.Group>

                        </div>

                        <Button variant="primary" type="submit" disabled={!isFormValid()}>
                            <BsCloudCheckFill />    Salvar
                        </Button>
                    </Form>

                </div>
            </TopBar>
        </SideBar>
    )
}