import React from 'react';
import { useOutletContext } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { Meteor } from 'meteor/meteor';


import {formatarData} from '../../api/dadosComponente';

const Home = () => {
  const { dados } = useOutletContext();

  const usuarioLogado = Meteor.userId();
  
  const botoesTarefas = useNavigate();
  
  const tarefasCadastrada = dados.filter(tarefa => (tarefa.categoria == "Cadastrada" && (!tarefa.tarefaPessoal || tarefa.criadorId === usuarioLogado)));
  const tarefasAndamento = dados.filter(tarefa => tarefa.categoria == "Andamento" && (!tarefa.tarefaPessoal || tarefa.criadorId === usuarioLogado));
  const tarefasConcluida = dados.filter(tarefa => (tarefa.categoria == "Concluída" && (!tarefa.tarefaPessoal || tarefa.criadorId === usuarioLogado)));

  return (
    <div className="home-container" style={{ padding: '20px' }}>
      <h1>Bem Vindo!</h1>
      
      <div onClick={()=> botoesTarefas('/Tarefas')}
      style={{ backgroundColor: '#990000', padding: '15px', borderRadius: '10px', marginTop: '20px', cursor:'pointer', color: '#ffffff',}}>
        <h2 >Tarefas Cadastradas:</h2>
        
        
        {tarefasCadastrada.length > 0 ? (
          <>
          <p>Você tem {tarefasCadastrada.length} tarefas pendentes para fazer.</p>

          <ul>
            {tarefasCadastrada.map(tarefa => (
              <li key={tarefa.id}>
                <strong>{tarefa.text}</strong> - <em>Prazo: {formatarData(tarefa.dataHora)}</em>
              </li>
            ))}
          </ul>
          </>
        ) : (
          <p>Nenhuma Tarefa Cadastrada.</p>
        )}

        
      </div>

     <div onClick={()=> botoesTarefas('/Tarefas')}
      style={{ backgroundColor: '#f07102', padding: '15px', borderRadius: '10px', marginTop: '20px', cursor:'pointer', color: '#ffffff',}}>
        <h2 >Tarefas em Andamento:</h2>
        
        
        {tarefasAndamento.length > 0 ? (
          <>
          <p>Você tem {tarefasAndamento.length} tarefas pendentes para fazer.</p>

          <ul>
            {tarefasAndamento.map(tarefa => (
              <li key={tarefa._id}>
                <strong>{tarefa.text}</strong> - <em>Prazo: {formatarData(tarefa.dataHora)}</em>
              </li>
            ))}
          </ul>
          </>
        ) : (
          <p>Nenhuma Tarefa em Andamento.</p>
        )}

        
      </div>

      <div onClick={()=> botoesTarefas('/Tarefas')}
      style={{ backgroundColor: '#059500', padding: '15px', borderRadius: '10px', marginTop: '20px', cursor:'pointer', color: '#ffffff',}}>
        <h2 >Tarefas Concluída:</h2>
        
        
        {tarefasConcluida.length > 0 ? (
          <>
          <p>Você tem {tarefasConcluida.length} tarefas concluídas.</p>

          <ul>
            {tarefasConcluida.map(tarefa => (
              <li key={tarefa._id}>
                <strong>{tarefa.text}</strong> 
              </li>
            ))}
          </ul>

          </>
        ) : (
          <p>Nenhuma Tarefa Concluída.</p>
        )}

        
      </div>
      




    </div>
  );
};

export default Home;