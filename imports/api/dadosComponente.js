import React from 'react';
import { Meteor } from 'meteor/meteor';
import { useNavigate } from 'react-router-dom';
import { TextField, Select, MenuItem, Button, FormControl, InputLabel, Box, Paper, Typography, Stack, Card } from '@mui/material';
import TaskAltIcon from '@mui/icons-material/TaskAlt';
import PersonIcon from '@mui/icons-material/Person';
export const formatarData = (dataString) => {
      if (!dataString) return '';
      const data = new Date(dataString);
      return data.toLocaleString('pt-BR', {
        dateStyle: 'short',
        timeStyle: 'short'
      });
    };


  

const DadosComponente = ({dados, removeTarefas, alterarStatus}) => {

  const botoesEditar= useNavigate();
  const usuarioLogado = Meteor.userId();
  


  const obterClasseStatus = (status) => {
    if (status === 'Concluída') return 'status-concluidas';
    if (status === 'Andamento') return 'status-andamento';
    return 'status-cadastrada';

  };

  const estiloCategoria = (categoria) => {
  switch (categoria) {
    case 'Cadastrada':
      return {
        backgroundColor: '#ffcdd2', 
        color: '#b71c1c',           
      };
    case 'Andamento':
      return {
        backgroundColor: '#ffe0b2', 
        color: '#e65100',           
      };
    case 'Concluída':
      return {
        backgroundColor: '#c8e6c9', 
        color: '#1b5e20',           
      };
   
  }
};


  if (dados.tarefaPessoal && dados.criadorId !== usuarioLogado){
    return null;
  }

  return (

  <Card className='dados' sx={{ p: 2, mb: 4 }}> 
    
    <Stack spacing={2}> 
  <TaskAltIcon sx={{ color: '#6768f2'}} />      
      <Box className='conteudo'>
        <Typography sx={{ color: '#000000e4', fontWeight: 'bold' }}> {dados.text}</Typography>
      </Box>

      


      <Box className='descricao'>
        <Typography variant="body2" >{dados.descricao}  </Typography>

        {dados.dataHora && (
          <Typography 
            className='data-tarefa' 
            sx={{ color: 'text.secondary', display: 'block', mt: 2, fontSize: '0.8rem' }}
          >
            📅 Prazo: {formatarData(dados.dataHora)}
          </Typography>
        )}
      </Box>

       <Box className='autor'>
        <Typography sx={{ color: 'text.secondary', fontStyle: 'italic', fontSize: '0.8rem' }}> <PersonIcon sx={{ color: 'text.secondary', fontSize: '1rem'}} />    Autor:     
{dados.autor}</Typography>
      </Box>


      <Box className='categoria'>
        <Typography sx={{...estiloCategoria(dados.categoria),
              borderRadius: '20px',              
              padding: '4px 12px',                
              display: 'inline-block',            
              fontSize: '0.75rem'}}>{dados.categoria}</Typography>
      </Box>


      

      {(dados.criadorId == Meteor.userId() )? (
      <Stack direction="row" spacing={50} sx={{ mt: 1 }}>
        <Button 
          variant="contained"
          sx={{ backgroundColor: '#6768f2', '&:hover': { backgroundColor: '#5556d1' } }} 
          onClick={() => botoesEditar(`/DetalhesTarefa/${dados._id}`)} 
        >
          Editar
        </Button>
        
        <Button 
          variant="contained"
          sx={{ backgroundColor: '#e40000', '&:hover': { backgroundColor: '#cc0000' } }}  
          onClick={() => removeTarefas(dados._id)}
        >
          Deletar
        </Button>
      </Stack>
):null}
    </Stack>
    
  </Card>
)

    
  
}

export default DadosComponente;



