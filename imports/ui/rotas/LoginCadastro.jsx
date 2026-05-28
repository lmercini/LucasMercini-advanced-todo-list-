import React, {useState} from 'react'
import { Accounts } from 'meteor/accounts-base';
import { useNavigate } from 'react-router-dom';

const LoginCadastro = ({ voltarParaLogin}) => {
//voltarParaLogin

  const [username,setUserName] = useState("");
  const [password,setPassword] = useState("");

  /*
  const [email,setEmail] = useState("");
  const [nascimento,setNascimento] = useState("");
  const [sexo,setSexo] = useState("");
  const [empresa,setEmpresa] = useState("");
*/


  const acesso = useNavigate(); 

  const submit = (e) => {
    e.preventDefault();
  
  
    Accounts.createUser({ username, password }, (erro) => {
      if (erro) {
        alert(erro.reason);
      }
      else{
        acesso('/');
      }
    });
  };

  return (
    <form onSubmit={submit} className="login-form">
      <h2 style={{ textAlign: 'center', margin: '0 0 20px 0', color: '#333' }}>Criar Conta</h2>
      
      <label htmlFor="username">Novo Usuário</label>

      <input
        type="text"
        placeholder="Crie um nome de usuário"
        name="userName"
        required
        onChange={(e) => setUserName(e.target.value)}
      />

      {/*
       <label htmlFor="username">Email</label>
      <input
        type="text"
        placeholder="Digite um email válido"
        name="email"
        required
        onChange={(e) => setEmail(e.target.value)}
      />
      */}

      <label htmlFor="password">Nova Senha</label>
      <input
        type="password"
        placeholder="Crie uma senha"
        name="password"
        required
        onChange={(e) => setPassword(e.target.value)}
      />

   
      

      <button type="submit" style={{ backgroundColor: '#6768f2' }}>Cadastrar e Entrar</button>

      <p style={{ textAlign: 'center', marginTop: '15px', color: '#666' }}>
        Já tem uma conta?{' '}
        <span 
          style={{ color: '#6768f2', cursor: 'pointer', fontWeight: 'bold' }} 
          onClick={voltarParaLogin}
        >
          Faça Login
        </span>
      </p>
    </form>
  );
};
export default LoginCadastro
