import { Meteor } from "meteor/meteor";
import React, { useState } from "react";
import LoginCadastro from "./LoginCadastro";

export const LoginForm = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [cadastro, setCadastro] = useState(false)

  const submit = (e) => {
    e.preventDefault();

    Meteor.loginWithPassword(username, password);
  };

  return (
    <>
    {cadastro ? (
      <LoginCadastro voltarParaLogin={() => setCadastro(false)}/>
    ):(

      <form onSubmit={submit} className="login-form">
      <h2 style={{ textAlign: 'center', margin: '0 0 20px 0', color: '#333' }}>Entrar</h2>

      <label htmlFor="username">Usuário</label>
      <input
        type="text"
        placeholder="Usuário"
        name="username"
        required
        onChange={(e) => setUsername(e.target.value)}
      />

      <label htmlFor="password">Senha</label>
      <input
        type="password"
        placeholder="Senha"
        name="password"
        required
        onChange={(e) => setPassword(e.target.value)}
      />

      <button type="submit">Entrar</button>

      <p style={{ textAlign: 'center', marginTop: '15px', color: '#666' }}>
        Não tem uma conta?{' '}
        <span 
          style={{ color: '#6768f2', cursor: 'pointer', fontWeight: 'bold' }} 
          onClick={() => setCadastro(true)}
        >
          Cadastre-se
        </span>
      </p>
    </form>
    )}
 </>
)}
