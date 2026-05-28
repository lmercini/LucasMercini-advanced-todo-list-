import React, { useState } from 'react';
import { useOutletContext, useOutlet , useNavigate} from 'react-router-dom';
import { Meteor } from 'meteor/meteor';
import DadosComponente from 'imports/api/dadosComponente';
import AddTarefas from 'imports/api/addTarefas';
import Busca from 'imports/api/busca';
import { Checkbox, FormControlLabel, Box, Pagination, Stack} from '@mui/material';

const Tarefas = () => {
  const { dados, busca, setBusca, maisTarefa, removeTarefas, alterarStatus, concluidas, setConcluidas } = useOutletContext();
  const usuarioAtual = Meteor.userId();

  const temRotaFilhaAtiva = useOutlet();
  const botoesEditar= useNavigate();
  const [paginacao,setPaginacao] = useState(1);
  const numPaginas = 4; 

  const tarefasFiltradas = dados.filter((e) => {
    const bateComBusca = e.text.toLowerCase().includes(busca.toLowerCase());
    const possoVer = !e.tarefaPessoal || e.criadorId === usuarioAtual;

    return bateComBusca && possoVer;
  })  
  const totalPaginas = Math.ceil(tarefasFiltradas.length / numPaginas);
  const indiceUltimoItem = paginacao * numPaginas;
  const indicePrimeiroItem = indiceUltimoItem - numPaginas;
  const tarefasPaginadas = tarefasFiltradas.slice(indicePrimeiroItem, indiceUltimoItem);

  const mudarPagina = (evento, novaPagina) => {
    setPaginacao(novaPagina);
  };

  return (
    <div>
      {temRotaFilhaAtiva ? (
        <Outlet context={{ dados }} />
      ) : (
        <>
          <h1>Lista de Tarefas</h1>
          <Busca busca={busca} setBusca={setBusca} />
          
          <Box sx={{ my: 2 }}>
          <FormControlLabel
            control={
              <Checkbox 
                checked={concluidas || false} 
                onChange={(e) => setConcluidas(e.target.checked)} 
                sx={{
                  color: '#3c3ca5',
                  '&.Mui-checked': {
                    color: '#3c3ca5',
                  },
                }}
              />
            }
            label="Exibir Tarefas Concluídas"
          />
        </Box>

          <div className='todo-list'>
           {tarefasPaginadas.map((item) => (
              <DadosComponente 
                key={item._id} 
                dados={item} 
                removeTarefas={removeTarefas} 
                alterarStatus={alterarStatus}
              />
            ))}
          </div>

          {totalPaginas > 1 && (
            <Stack spacing={2} sx={{ mt: 4, mb: 4, alignItems: 'center' }}>
              <Pagination 
                count={totalPaginas} 
                page={paginacao} 
                onChange={mudarPagina} 
                sx={{
                  '& .MuiPaginationItem-root.Mui-selected': {
                    backgroundColor: '#3c3ca5' ,
                    color: '#fff',
                    '&:hover': {
                      backgroundColor: '#323375',
                    }
                  }
                }}
              />
            </Stack>
          )}

          <AddTarefas maisTarefa={maisTarefa} />
        </>
      )}
    </div>
  );
};

export default Tarefas;