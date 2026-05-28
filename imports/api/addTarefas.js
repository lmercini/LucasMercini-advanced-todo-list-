import React, { useState } from 'react';
import { TextField, Select, MenuItem, Button, FormControl, InputLabel, Box, Checkbox, FormControlLabel } from '@mui/material';
import { useTracker } from 'meteor/react-meteor-data';


const AddTarefas = ({maisTarefa}) => {
  const usuarioLogado = useTracker(() => Meteor.user());

 

  const [valor,setValor] = useState('');
  const [categoria,setCategoria] = useState('');
  const [descricao,setDescricao] = useState('');
  const [dataHora,setDataHora] = useState('');
  const [pessoal, setPessoal] = useState(false)

  const autor = usuarioLogado.profile?.nome 


// função responsável por dizer o que acontece quando o usuário clica no botão  

const hadleSubmit = (e) =>{
    e.preventDefault();
    if (!valor || !categoria ){
        return;
    }

    console.log("Valor do checkbox é ", pessoal);
    //dados(valor,categoria)
    maisTarefa(valor, categoria, descricao,dataHora, autor, pessoal )
    console.log(valor,categoria)
//assim que armazenar os valores, limpa os campos
    setValor("");
    setCategoria("");
    setDescricao("");
    setDataHora("");
    setPessoal(false);
}


    return(
    <div className='add-Tarefas'>


        <Box component="form" onSubmit={hadleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 4 }}>
  <h2>Criar Tarefa</h2>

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
  
  <FormControlLabel
          control={
            <Checkbox 
              checked={pessoal || false} 
              onChange={(e) => setPessoal(e.target.checked)} 
              sx={{
                color: '#3c3ca5',
                '&.Mui-checked': {
                  color: '#3c3ca5',
                },
              }}
            />
          }
          label="Tarefa Pessoal"
        />



  <Button type='submit' variant="contained" fullWidth sx={{ 
          backgroundColor: '#3c3ca5', 
          '&:hover': { backgroundColor: '#323375' } 
        }}>
    Criar tarefa
  </Button>
</Box>
      
    </div>
  ) 
};

export default AddTarefas
