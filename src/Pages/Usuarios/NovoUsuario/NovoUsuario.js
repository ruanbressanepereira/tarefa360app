import { useEffect, useState } from "react";
import { SideBar } from "../../../Components/SideBar/SideBar";
import { TopBar } from "../../../Components/TopBar/TopBar";
import style from "./NovoUsuario.module.css";
import { useNavigate } from "react-router-dom";
import UsuarioAPI from "../../../Services/UsuarioAPI";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import { IoMdSave } from "react-icons/io";
import { MdClose } from "react-icons/md";

export function NovoUsuario() {
    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [tipoUsuario, setTipoUsuario] = useState('');
    const [TiposUsuarios, setTiposUsuarios] = useState([]);

    const navigate = useNavigate();


    useEffect(() => {
        const fetchTiposUsuarios = async () => {
            try {
                const tipos = await UsuarioAPI.listarTiposUsuarioAsync();
                setTiposUsuarios(tipos);
            }
            catch (error) {
                console.error('Erro ao buscar tipos de usuários:', error);
            }
        };

        fetchTiposUsuarios();
    }, []);


    const handleSubmit = async (e) => {
        e.preventDefault();
        if (isFormValid()) {
            await UsuarioAPI.criarAsync(nome, email, senha, tipoUsuario);
            navigate('/usuarios')
        } else {
            alert('Por favor, preencha todos os campos.');
        }
    };

    const isFormValid = () => {
        return nome && email && senha && tipoUsuario;
    };


    return (
        <SideBar>
            <TopBar>
                <div className={style.pagina_conteudo}>
                    <h3>Novo Usuário</h3>

                    <Form onSubmit={handleSubmit}>
                        <div className={style.pagina_coluna1}>
                            <Form.Group controlId="formNome" className="mb-3">
                                <Form.Label>Nome</Form.Label>
                                <div className={style.campo_icone}>
                                    <Form.Control
                                        type="text"
                                        placeholder="Digite seu nome"
                                        name="nome"
                                        maxLength={100}
                                        minLength={3}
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

                            <Form.Group controlId="formTiposUsuario" className="mb-3">
                                <Form.Label>Tipos de Usuário</Form.Label>
                                <div className={style.campo_tipoDeUsuario}>
                                    <Form.Control
                                        as="select"
                                        name="tiposUsuario"
                                        value={tipoUsuario}
                                        onChange={(e) => setTipoUsuario(e.target.value)}
                                        required
                                    >
                                        <option value="">Selecione o tipo de usuário</option>
                                        {TiposUsuarios.map((tipo) => (
                                            <option key={tipo.id} value={tipo.id}>{tipo.nome}</option>
                                        ))}
                                    </Form.Control>
                                </div>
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