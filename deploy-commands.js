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

// COLOQUE OS IDs AQUI
const CLIENT_ID = '1513599621945888820';
const GUILD_ID = '1513267848720420884';

(async () => {
  try {
    console.log('Registrando comandos...');

    await rest.put(
      Routes.applicationGuildCommands('1513599621945888820', '1513267848720420884'),
      { body: commands }
    );

    console.log('✅ Comandos registrados!');
  } catch (error) {
    console.error(error);
  }
})();