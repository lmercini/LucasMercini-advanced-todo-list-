import React, { useState, useEffect } from 'react';
import { useParams, useOutletContext, useNavigate } from 'react-router-dom';
import { TextField, Select, Card, MenuItem, Button, FormControl, InputLabel, Box, Paper, Typography, Stack } from '@mui/material';import { formatarData } from '../../api/dadosComponente';

const DetalhesTarefa = () => {
  
  const { dados, editarTarefas } = useOutletContext();
  const { id } = useParams();
  const retornar = useNavigate(); 

  const tarefaClick = dados.find((item) => item._id === id);

  const [valor, setValor] = useState(tarefaClick?.text || '');
  const [categoria, setCategoria] = useState(tarefaClick?.categoria || '');
  const [descricao, setDescricao] = useState(tarefaClick?.descricao || '');
  const [dataHora, setDataHora] = useState(tarefaClick?.dataHora || '');
  const [modoEditar,setModoEditar] = useState(false)
  const [salvando, setSalvando] = useState(false);

  useEffect(() => {
    if (tarefaClick) {
      setValor(tarefaClick.text);
      setCategoria(tarefaClick.categoria);
      setDescricao(tarefaClick.descricao);
      setDataHora(tarefaClick.dataHora);
    }
  }, [tarefaClick]);

  const hadleSubmit = (e) => {
    e.preventDefault();
    if (!valor || !categoria) {
        return;
    }
    setSalvando(true); 
    const tarefaPronta = {...tarefaClick,
      text: valor,          
      categoria: categoria,
      descricao: descricao,
      dataHora: dataHora
    }; 

    editarTarefas(tarefaPronta);
    retornar('/Tarefas');
    
  }; 


  const atualizarStatusRapido = (novoStatus) =>{
    setSalvando(true);
    const tarefaPronta = {
      ...tarefaClick, 
      categoria: novoStatus
    };
    
    editarTarefas(tarefaPronta);
    
    retornar('/Tarefas');
  }




  if (!tarefaClick) {
    if (salvando) {
      return null; 
    }
    return <h2 style={{ padding: '20px' }}>Tarefa não encontrada!</h2>;
  }

  return (
    
     <div>
      <h1>Editar Tarefa</h1>
      
          <Paper
        elevation={3}
        sx={{
          p: 3,
          borderRadius: 2,
          mb: 3
        }}
      >
        <Typography>
          <strong>Nome atual:</strong> {tarefaClick.text}
        </Typography>

        <Typography>
          <strong>Descrição atual:</strong> {tarefaClick.descricao}
        </Typography>

        <Typography>
          <strong>Data atual:</strong> {formatarData(tarefaClick.dataHora)}
        </Typography>

        
        <Typography>
          <strong>Situação atual:</strong> {tarefaClick.categoria}
        </Typography>

      </Paper>

        <Stack direction="row" spacing={10} sx={{ mb: 4, mt: 2 }}>
        <Button
          variant="contained"
          sx={{ backgroundColor: '#dd0000', '&:hover': { backgroundColor: '#753232' } }}
          onClick={() => atualizarStatusRapido("Cadastrada")}
        >
          Cadastrada
        </Button>

        <Button
          variant="contained"
          sx={{ backgroundColor: '#f07102', '&:hover': { backgroundColor: '#b35400' } }}
          onClick={() => atualizarStatusRapido("Andamento")}
        >
          Em Andamento
        </Button>

        <Button
          variant="contained"
          disabled={tarefaClick.categoria !== "Andamento"}
          sx={{
            backgroundColor: '#059500',
            '&:hover': { backgroundColor: '#036600' },
            '&.Mui-disabled': { backgroundColor: '#e0e0e0', color: '#9e9e9e' }
          }}
          onClick={() => atualizarStatusRapido("Concluída")}
        >
          Concluída
        </Button>
      </Stack>


     <Button  variant="contained" fullWidth sx={{ 
          backgroundColor: '#3c3ca5', 
          '&:hover': { backgroundColor: '#323375' } 
        }} onClick={()=> setModoEditar(true)}>
        Editar tarefa
      </Button>


    {modoEditar ? (
    <div >


      <Box component="form" onSubmit={hadleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 4 }}>
        <TextField 
          label="Digite o Título" 
          variant="outlined" 
          value={valor}
          onChange={(e) => setValor(e.target.value)}
          fullWidth
        />
      
        <TextField
          label="Data e Hora Limite"
          type="datetime-local"
          value={dataHora}
          onChange={(e) => setDataHora(e.target.value)}
          slotProps={{ inputLabel: { shrink: true } }}
          fullWidth
        />
      
        <TextField 
          label="Digite a Descrição" 
          variant="outlined" 
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
          fullWidth
        />

      {/*
        <FormControl fullWidth>
          <InputLabel id="situacao-label">Selecione a situação</InputLabel>
          <Select
            labelId="situacao-label"
            value={categoria}
            label="Selecione a situação"
            onChange={(e) => setCategoria(e.target.value)}
          >
            <MenuItem value="Cadastrada">Cadastrada</MenuItem>
            <MenuItem value="Andamento">Em Andamento</MenuItem>
            <MenuItem value="Concluída">Concluída</MenuItem>
          </Select>
        </FormControl>
      */}
        <Button type='submit' variant="contained" fullWidth sx={{ 
          backgroundColor: '#3c3ca5', 
          '&:hover': { backgroundColor: '#323375' } 
        }}>
          Salvar Edição 
        </Button>
      </Box>
     </div> 
    ):null
  } 
  
    </div>
  
       
  );
}

export default DetalhesTarefa;