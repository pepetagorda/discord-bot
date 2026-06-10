const {
    SlashCommandBuilder,
    ActionRowBuilder,
    ButtonBuilder,
    ButtonStyle,
    EmbedBuilder
} = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('painel')
        .setDescription('Envia o painel'),

    async execute(interaction) {

        const embed = new EmbedBuilder()
            .setTitle('👑 Painel do Servidor')
            .setDescription('Clique em um botão abaixo.')
            .setColor('#808080');

        const row = new ActionRowBuilder()
            .addComponents(
                new ButtonBuilder()
                    .setCustomId('regras')
                    .setLabel('📜 Regras')
                    .setStyle(ButtonStyle.Secondary),

                new ButtonBuilder()
                    .setCustomId('boost')
                    .setLabel('🚀 Boost')
                    .setStyle(ButtonStyle.Primary),

                new ButtonBuilder()
                    .setCustomId('suporte')
                    .setLabel('🎫 Suporte')
                    .setStyle(ButtonStyle.Success)
            );

        await interaction.reply({
            embeds: [embed],
            components: [row]
        });
    }
};