require('dotenv').config();
const { REST, Routes } = require('discord.js');

const commands = [
  {
    name: 'booster',
    description: 'Veja os benefícios de boostar o servidor'
  },
  {
    name: 'criarcargo',
    description: 'Cria seu cargo personalizado (apenas 2x boosters)'
  }
];

const rest = new REST({ version: '10' }).setToken(process.env.TOKEN);

const CLIENT_ID = '1513599621945888820';
const GUILD_ID = '1513940160956596344';

(async () => {
  try {
    console.log('Registrando comandos...');
    console.log('TOKEN carregado?', !!process.env.TOKEN);
    console.log('Início do token:', process.env.TOKEN?.substring(0, 10));
    console.log('CLIENT_ID:', CLIENT_ID);
    console.log('GUILD_ID:', GUILD_ID);

    await rest.put(
      Routes.applicationGuildCommands(CLIENT_ID, GUILD_ID),
      { body: commands }
    );

    console.log('✅ Comandos registrados!');
  } catch (error) {
    console.error(error);
  }
})();