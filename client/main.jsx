import React from 'react';
import { createRoot } from 'react-dom/client';
import { Meteor } from 'meteor/meteor';
import { App } from '/imports/ui/App'; 
import { Meteor } from 'meteor/meteor';
import { Accounts } from 'meteor/accounts-base';

import {
  createBrowserRouter,
  RouterProvider
} from 'react-router-dom'

import Home from "imports/ui/rotas/Home"
import DetalhesTarefa from "imports/ui/rotas/DetalhesTarefa"
import Tarefas from "imports/ui/rotas/Tarefas"
import LoginForm from "imports/ui/rotas/LoginForm"
import LoginCadastro from "imports/ui/rotas/LoginCadastro"
import Perfil from "imports/ui/rotas/Perfil"




import ErroPag from "imports/ui/rotas/ErroPag"

const router = createBrowserRouter([
  {
    path: "/",
    element: <App/>,
    errorElement: <ErroPag/>,
    children: [
      {
        index: true,
        element: <Home/>,
      },
      {
        path: "Tarefas",
        element: <Tarefas/>,
      },
      {
        path: "DetalhesTarefa/:id", 
        element: <DetalhesTarefa/>,
        
      },

      {
        path: "Login", 
        element: <LoginForm/>,
        
      },

      {
        path: "LoginCadastro", 
        element: <LoginCadastro/>,
        
      },

      {
        path: "Perfil", 
        element: <Perfil/>,
        
      }  
     
    ]
  },
]);

Meteor.startup(() => {


 
  const container = document.getElementById('react-target');
  
  if (!container) return;

  const root = createRoot(container);
  root.render(<RouterProvider router={router} />);
  //root.render(<App />);
});