
const { Client, GatewayIntentBits, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, Events } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers
  ]
});

const TOKEN = process.env.DISCORD_TOKEN;

// Change this to your verification channel ID
const VERIFY_CHANNEL_ID = 'YOUR_CHANNEL_ID';

// Change this to your verified role ID
const VERIFIED_ROLE_ID = 'YOUR_ROLE_ID';

client.once(Events.ClientReady, () => {
  console.log(`Bot online as ${client.user.tag}`);
});

client.on(Events.GuildMemberAdd, async (member) => {
  const channel = member.guild.channels.cache.get(VERIFY_CHANNEL_ID);
  if (!channel) return;

  const embed = new EmbedBuilder()
    .setColor('#5865F2')
    .setTitle('Welcome to our shop!')
    .setDescription(
      `Hello ${member}, welcome!\n\nPlease click the button below to verify and access the server.`
    )
    .setFooter({ text: 'Shop Verification' });

  const row = new ActionRowBuilder().addComponents(
    new ButtonBuilder()
      .setCustomId('verify_member')
      .setLabel('Verify')
      .setStyle(ButtonStyle.Success)
  );

  await channel.send({ embeds: [embed], components: [row] });
});

client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isButton()) return;
  if (interaction.customId !== 'verify_member') return;

  const role = interaction.guild.roles.cache.get(VERIFIED_ROLE_ID);

  if (!role) {
    return interaction.reply({
      content: 'Verification role not found. Please contact staff.',
      ephemeral: true
    });
  }

  if (interaction.member.roles.cache.has(VERIFIED_ROLE_ID)) {
    return interaction.reply({
      content: 'You are already verified!',
      ephemeral: true
    });
  }

  try {
    await interaction.member.roles.add(role);

    await interaction.reply({
      content: 'Successfully verified! Welcome to the shop!',
      ephemeral: true
    });
  } catch (error) {
    console.error(error);
    await interaction.reply({
      content: 'Verification failed. Please contact staff.',
      ephemeral: true
    });
  }
});

client.login(TOKEN);
