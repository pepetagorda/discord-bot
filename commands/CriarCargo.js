const { SlashCommandBuilder } = require('discord.js');
const CARGO_2BOOST = '1513608961977221251';
const MAX_MEMBROS  = 6;

module.exports = {
  data: new SlashCommandBuilder()
    .setName('criarcargo')
    .setDescription('Cria seu cargo personalizado (apenas 2x boosters)')
    .addStringOption(o => o.setName('nome').setDescription('Nome do cargo').setRequired(true))
    .addStringOption(o => o.setName('emoji').setDescription('Emoji do cargo').setRequired(false))
    .addStringOption(o => o.setName('cor').setDescription('Cor em hex (ex: #ff5555)').setRequired(false)),

  async execute(interaction) {
    const member = interaction.member;

    if (!member.roles.cache.has('1513608961977221251')) {
      return interaction.reply({ content: '❌ Apenas membros com 2x boost podem criar cargos.', ephemeral: true });
    }

    const nome  = interaction.options.getString('nome');
    const emoji = interaction.options.getString('emoji') || '';
    const cor   = interaction.options.getString('cor') || '#f47fff';

    try {
      const cargo = await interaction.guild.roles.create({
        name: `${emoji} ${nome}`,
        color: cor,
        reason: `Cargo personalizado de ${member.user.tag} (2x booster)`,
      });

      await member.roles.add(cargo);
      await interaction.reply({
        content: `✅ Cargo ${cargo} criado! Use /addcargo para adicionar em até ${MAX_MEMBROS} membros.`,
        ephemeral: true
      });
    } catch (e) {
      interaction.reply({ content: '❌ Erro ao criar o cargo. Verifique as permissões do bot.', ephemeral: true });
    }
  }
};