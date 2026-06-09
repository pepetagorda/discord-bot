const { EmbedBuilder, PermissionFlagsBits } = require('discord.js');

// IDs — substitua pelos seus
const CARGO_1BOOST  = '1513272611369390110';
const CARGO_2BOOST  = '1513608961977221251';
const LOG_CHANNEL   = '1513607692613058621';

module.exports = {
  name: 'guildMemberUpdate',
  execute: [async (oldMember, newMember) => {

    const eraBoosting = !!oldMember.premiumSince;
    const estaBoosting = !!newMember.premiumSince;
    const guild = newMember.guild;

    // Usuário começou a boostar
    if (!eraBoosting && estaBoosting) {
      const boosts = newMember.premiumSubscriptionCount || 1;
      await aplicarBeneficios(newMember, boosts, guild);
    }

    // Usuário parou de boostar
    if (eraBoosting && !estaBoosting) {
      await removerBeneficios(newMember, guild);
    }
  }]
};

async function aplicarBeneficios(member, boosts, guild) {
  const log = guild.channels.cache.get('1513607692613058621');

  if (boosts >= 2) {
    // 2 boosts: remove cargo 1x, adiciona 2x
    await member.roles.remove('1513272611369390110').catch(() => {});
    await member.roles.add('1513608961977221251');

    const embed = new EmbedBuilder()
      .setColor('#f47fff')
      .setTitle('⚡ 2x Boost — Benefícios Completos')
      .setDescription(`${member} deu 2 boosts no servidor!`)
      .addFields(
        { name: 'Perms gerais', value: 'áudio, gif, fig ext, emoji ext, img, tela' },
        { name: 'Cargo próprio', value: 'pode criar cargo (nome + emoji) e adicioná-lo em até 6 membros' }
      )
      .setTimestamp();

    if (log) log.send({ embeds: [embed] });
    member.send({ embeds: [embed] }).catch(() => {});

  } else {
    // 1 boost
    await member.roles.add('1513272611369390110');

    const embed = new EmbedBuilder()
      .setColor('#f47fff')
      .setTitle('💜 1x Boost — Obrigado!')
      .setDescription(`${member} impulsionou o servidor!`)
      .addFields(
        { name: 'Cargo', value: '@Server Booster' },
        { name: 'Perms gerais', value: 'áudio, gif, fig ext, emoji ext, img, tela' }
      )
      .setTimestamp();

    if (log) log.send({ embeds: [embed] });
    member.send({ embeds: [embed] }).catch(() => {});
  }
}

async function removerBeneficios(member, guild) {
  await member.roles.remove(['1513272611369390110', '1513608961977221251']).catch(() => {});
  const log = guild.channels.cache.get('1513607692613058621');
  if (log) log.send(`🔴 ${member} removeu o boost. Cargos de booster retirados.`);
}