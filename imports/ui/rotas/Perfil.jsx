import React, { useState, useEffect } from 'react';
import { Meteor } from 'meteor/meteor';
import { useTracker } from 'meteor/react-meteor-data';
import { Box, Paper, Typography, TextField, MenuItem, Button, Avatar, Stack } from '@mui/material';



const Perfil = () => {

  const usuarioLogado = useTracker(() => Meteor.user());
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [nascimento, setNascimento] = useState("");
  const [sexo, setSexo] = useState("");
  const [empresa, setEmpresa] = useState("");
  const [fotoBase64, setFotoBase64] = useState("");

  const [trava, setTrava] = useState(false)

  /*
  const [usuario, setUsuario] = useState([
    { user: "meteorite", email: "meteorite@meteor", nascimento: "2026-05-19", sexo: "masculino", empresa: "google", fotoBase64:"" },
   
  ]);*/

  //preenche com o que já está salvo ou com ""
  //if (usuarioLogado && usuarioLogado.profile) é uma segurança para rodar quando o usuario estiver carregado
  useEffect(() => {
    if (usuarioLogado && usuarioLogado.profile && !trava ) {
      const profileSalvo = usuarioLogado.profile;
      setNome(profileSalvo.nome || '');
      setEmail(profileSalvo.email || '');
      setNascimento(profileSalvo.nascimento || '');
      setSexo(profileSalvo.sexo || '');
      setEmpresa(profileSalvo.empresa || '');
      setFotoBase64(profileSalvo.fotoBase64 || '');
      setTrava(true)
    }
  }, [usuarioLogado]);


  const conversaoFoto = (e) => {
    const arquivo = e.target.files[0];
    if (arquivo) {
      const leitor = new FileReader();
      leitor.onloadend = () => {
        setFotoBase64(leitor.result); 
      };
      leitor.readAsDataURL(arquivo);
    }
  };

  const handleSalvar = (e) => {
    e.preventDefault();

    if (!sexo) {
      alert('Por favor, selecione uma opção no campo Sexo.');
      return;
    }

  const dadosDoPerfil = {
      nome:nome,
      email:email,
      nascimento:nascimento,
      sexo:sexo,
      empresa:empresa,
      fotoBase64:fotoBase64 
    };

    //  Meteor.users.update(Meteor.userId atualiza apenas o documento do usuário que está logado no momento
    Meteor.users.update(Meteor.userId(), {
      $set: { profile: dadosDoPerfil }
    }, (erro) => {
      if (erro) {
        alert("Erro: "+erro.reason);
      } else {
        alert('Perfil atualizado com sucesso!');
      }
    });
  };
  
   return (

    <div>
      <h2 style={{ textAlign: 'center' }}>Perfil de Usuário</h2>

<Box display="flex" justifyContent="center" mb={4} sx={{ 
    display: 'flex', 
    justifyContent: 'center', 
    width: '100%',            
    marginBottom: '32px'      
  }}>
      {fotoBase64 ? (
        <Avatar
          src={fotoBase64}
          alt="Foto de Perfil"
          sx={{ width: 120, height: 120, border: '3px solid #6768f2' }}
        />
      ) : (
        <Avatar sx={{ width: 120, height: 120, bgcolor: '#e0e0e0', color: '#777' }}>
          Sem Foto
        </Avatar>
      )}
    </Box>


<Box component="form" onSubmit={handleSalvar} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>

        <Stack spacing={3}>
        
        <TextField
          label="Nome Completo"
          required
          fullWidth
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />


          <TextField
          label="Email"
          required
          fullWidth
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />


      <TextField
          label="Data de Nascimento"
          type="date"
          required
          fullWidth
          slotProps={{ inputLabel: { shrink: true } }}          value={nascimento}
          onChange={(e) => setNascimento(e.target.value)}
        />


        <TextField
          select
          label="Sexo"
          required
          fullWidth
          value={sexo}
          onChange={(e) => setSexo(e.target.value)}
        >
          <MenuItem value="" disabled>Selecione uma opção...</MenuItem>
          <MenuItem value="Feminino">Feminino</MenuItem>
          <MenuItem value="Masculino">Masculino</MenuItem>
          <MenuItem value="Outro">Outro</MenuItem>
          <MenuItem value="Prefiro não informar">Prefiro não informar</MenuItem>
        </TextField>

        <TextField
          label="Empresa"
          required
          fullWidth
          value={empresa}
          onChange={(e) => setEmpresa(e.target.value)}
        />



        

        <div style={{ display: 'flex', flexDirection: 'column' }}>

        <label>Alterar Foto de Perfil</label>
        <input type='file'
        accept="image/*"
        onChange={conversaoFoto}
        />

        </div>

        






     
      </Stack>

      

      <Button type='submit' variant="contained" fullWidth sx={{ 
          backgroundColor: '#3c3ca5', 
          '&:hover': { backgroundColor: '#323375' }}}>Salvar Alterações</Button>

      </Box>
   
    </div>
  )
}



export default Perfil 



