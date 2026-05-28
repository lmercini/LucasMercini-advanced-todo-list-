import { useState } from 'react';
import React from 'react';
import './App.css'
import { Meteor } from 'meteor/meteor';
import { useTracker } from 'meteor/react-meteor-data';
import { TarefasCollection } from '../api/TarefasCollection';


import { LoginForm } from './rotas/LoginForm';
import DadosComponente from '../api/dadosComponente';
import AddTarefas from '../api/addTarefas';
import Busca from '../api/busca';

import { Outlet } from 'react-router-dom';
import NavBar from '../api/NavBar';

export const App = () => {
  const user = useTracker(() => Meteor.user());
  const logout = () => Meteor.logout();
/*
  const [dados, setDados] = useState([
    { id: 1, text: "ir para academia", categoria: "Cadastrada", isCompleted: false, descricao: "antes de para a escola de manhã", dataHora: "2026-05-19T07:00", autor:"Adm", criadorId:"xmrBhWEhAwqCkiXzR", tarefaPessoal:false },
    { id: 2, text: "fazer a API", categoria: "Andamento", isCompleted: false, descricao: "com css pronto", dataHora: "2026-05-19T07:00",autor:"Adm" , criadorId:"xmrBhWEhAwqCkiXzR",tarefaPessoal:false },
    { id: 3, text: "estudar react", categoria: "Concluída", isCompleted: false, descricao: "estudar paginação", dataHora: "2026-05-19T07:00", autor:"Adm" , criadorId:"xmrBhWEhAwqCkiXzR", tarefaPessoal:true}
  ]);
*/
  const [busca, setBusca] = useState('');
  const [concluidas, setConcluidas] = useState(false);
  const { dados, isLoading } = useTracker(() => {
    if (!Meteor.userId()) {
      return { dados: [], isLoading: false };
    
    }


    const handler = Meteor.subscribe('tarefasPublicadas', concluidas);
    const listaDoBanco = TarefasCollection.find().fetch();

    return { dados: listaDoBanco, isLoading: !handler.ready() };
  }, [concluidas]);

  const maisTarefa = (text, categoria, descricao, dataHora, autor, tarefaPessoal) => {
    TarefasCollection.insert({
      text,
      categoria,
      descricao,
      dataHora,
      isCompleted: false,
      autor,
      criadorId: Meteor.userId(),
      tarefaPessoal
    });
  };

  const removeTarefas = (id) => {
    TarefasCollection.remove(id);
  };

  const editarTarefas = (tarefaEditada) => {
    TarefasCollection.update(tarefaEditada._id, {
      $set: {
        text: tarefaEditada.text,
        categoria: tarefaEditada.categoria,
        descricao: tarefaEditada.descricao,
        dataHora: tarefaEditada.dataHora,
        isCompleted: tarefaEditada.isCompleted
      }
    });
  };

  if (isLoading && dados.length === 0) {
    return <div style={{ padding: '20px' }}>Carregando tarefas...</div>;
  }


  return (
    <div className="main">
      {user ? (
        <div className='app'>
          <NavBar user={user} logout={logout} />
          <Outlet context={{ dados, busca, setBusca, maisTarefa, removeTarefas, editarTarefas, concluidas, setConcluidas }} />          
          
          
          <p  
          style={{ textAlign: 'right',
            color: '#000000',}}>2026 - Lucas Lopes Mercini</p>
        </div>
      ) : (
        <LoginForm />
      )}
    </div>
  );
};