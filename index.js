require('dotenv').config();
const { Client, GatewayIntentBits, Collection } = require('discord.js');
const fs = require('fs');
const path = require('path');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildPresences,
  ]
});

// Quando o bot ficar online
client.once('clientReady', () => {
  console.log(`✅ Logado como ${client.user.tag}`);
});

// Carrega eventos
const eventsPath = path.join(__dirname, 'events');
fs.readdirSync(eventsPath).forEach(file => {
  const event = require(path.join(eventsPath, file));
  client.on(event.name, ...event.execute);
});

// Carrega comandos
client.commands = new Collection();
const cmdsPath = path.join(__dirname, 'commands');
fs.readdirSync(cmdsPath).forEach(file => {
  const cmd = require(path.join(cmdsPath, file));
  client.commands.set(cmd.data.name, cmd);
});

client.on('interactionCreate', async interaction => {
  if (!interaction.isChatInputCommand()) return;

  const cmd = client.commands.get(interaction.commandName);

  if (cmd) {
    try {
      await cmd.execute(interaction);
    } catch (error) {
      console.error(error);
    }
  }
});

client.login(process.env.TOKEN);