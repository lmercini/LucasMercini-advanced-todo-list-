import React, { useState } from 'react';
import { Link } from 'react-router-dom';

import { 
  AppBar, Box, Toolbar, Button, IconButton, Drawer, 
  List, ListItem, ListItemButton, ListItemIcon, ListItemText 
} from '@mui/material';

import MenuIcon from '@mui/icons-material/Menu';
import HomeIcon from '@mui/icons-material/Home';
import ListAltIcon from '@mui/icons-material/ListAlt';
import PersonIcon from '@mui/icons-material/Person';

const NavBar = ({user , logout}) => {

  const [aberto, setAberto] = useState(false);

  const [drawerAberto, setDrawerAberto] = useState(false);

  const toggleDrawer = (open) => (event) => {

    if (event.type === 'keydown' && (event.key === 'Tab' || event.key === 'Shift')) {
      return;
    }
    setDrawerAberto(open);
  };

  const conteudoDrawer = (
    <Box
      sx={{ width: 250 }}
      role="presentation"
      onClick={toggleDrawer(false)} 
      onKeyDown={toggleDrawer(false)}
    >
      <List>
        {/* Item 1: Home */}
        <ListItem disablePadding>
          <ListItemButton component={Link} to="/">
            <ListItemIcon>
              <HomeIcon />
            </ListItemIcon>
            <ListItemText primary="Início" />
          </ListItemButton>
        </ListItem>

        {/* Item 2: Tarefas */}
        <ListItem disablePadding>       
          <ListItemButton component={Link} to="/Tarefas">
            <ListItemIcon>
              <ListAltIcon />
            </ListItemIcon>
            <ListItemText primary="Minhas Tarefas" />
          </ListItemButton>
        </ListItem>
    

      <ListItem disablePadding>       
          <ListItemButton component={Link} to="/Perfil">
            <ListItemIcon>
              <PersonIcon />
            </ListItemIcon>
            <ListItemText primary="Perfil" />
          </ListItemButton>
        </ListItem>
      </List>


    </Box>
  );

  return (
 



  
  <Box sx={{ flexGrow: 1 }}>
    
      <AppBar position="static" sx={{ backgroundColor: '#6768f2',
        borderRadius: '15px'
      }}>



        <Toolbar variant="dense" sx={{ minHeight: '45px' }}>
        
        <IconButton 
          size='small' 
          edge="start" 
          color="inherit" 
          aria-label="menu" 
          sx={{ mr: 2 }}
          onClick={toggleDrawer(true)} 
        >
          <MenuIcon />
        </IconButton>

       
       
          <Button color="inherit" component={Link} to="/">
            Home
          </Button>

          <Button color="inherit" component={Link} to="/Tarefas">
            Tarefas
          </Button> 
          
          <Button color="inherit" component={Link} to="/Perfil">
            Perfil
          </Button>
          
          <Box sx={{ flexGrow: 1 }} />

          <Button color="inherit" onClick={logout}>
               {user.username} Logout
          </Button>
        </Toolbar>

      
      </AppBar>

        <Drawer
        anchor="left"
        open={drawerAberto}
        onClose={toggleDrawer(false)}
      >
        {conteudoDrawer}
      </Drawer>
    </Box>
  );

}

export default NavBar


