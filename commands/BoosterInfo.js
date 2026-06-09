const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('booster')
    .setDescription('Veja os benefícios de boostar o servidor'),

  async execute(interaction) {
    const embed = new EmbedBuilder()
      .setColor('#36393F')
      .setTitle('👑 Benefícios de Booster')
      .addFields(
        {
          name: '⚡ 1x Boost',
          value: [
            '> Cargo: **@Server Booster**',
            '> Permissões gerais:',
            '> `áudio` · `gif` · `figurinha ext` · `emoji ext` · `imagem` · `tela`',
          ].join('\n'),
        },
        {
          name: '✨ 2x Boost',
          value: [
            '> Tudo do 1x boost, mais:',
            '> **Cargo próprio** — nome + emoji',
            '> Pode adicionar seu cargo em até **6 membros**',
          ].join('\n'),
        }
      )
      .setFooter({ text: 'Use /cargo para criar seu cargo personalizado (2x boost)' })
      .setTimestamp();

    await interaction.reply({ embeds: [embed], ephemeral: true });
  }
};