import { Meteor } from 'meteor/meteor';
import { Accounts } from 'meteor/accounts-base'; 
import { TarefasCollection } from '../imports/api/TarefasCollection'; 

Meteor.publish('tarefasPublicadas', function (mostrarConcluidas) {
  if (!this.userId) {
    return this.ready();
  }
  
  let query = {}; 
  if (!mostrarConcluidas) {
    query.categoria = { $ne: 'Concluída' }; 
  }

  return TarefasCollection.find(query);
});

Meteor.startup(async () => {
  const SEED_USERNAME = 'meteorite';
  const SEED_PASSWORD = 'password';

  if (!(await Accounts.findUserByUsername(SEED_USERNAME))) {
    await Accounts.createUser({
      username: SEED_USERNAME,
      password: SEED_PASSWORD,
    });
  }

  console.log("Servidor rodando...");
});