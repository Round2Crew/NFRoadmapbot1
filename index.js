require('dotenv').config();
const {
  Client,
  GatewayIntentBits,
  EmbedBuilder,
} = require('discord.js');

const client = new Client({
  intents: [GatewayIntentBits.Guilds],
});

client.once('ready', () => {
  console.log(`Logget ind som ${client.user.tag}`);
});

client.on('interactionCreate', async (interaction) => {
  if (!interaction.isChatInputCommand()) return;
  if (interaction.commandName !== 'roadmap') return;

  const imageUrl = process.env.ROADMAP_IMAGE_URL;

  const embed = new EmbedBuilder()
    .setTitle('Nordic Frontline – Roadmap')
    .setDescription(
      [
        '**Version 1.0 – Q4 2025**',
        '',
        '• Modern Era 2.0 loadouts',
        '• Nye NF uniforms & patches',
        '• WCS rework & XP-system',
        '• Nye events & operations',
      ].join('\n'),
    )
    .setColor(0x0b3d29) // mørk grøn / NF-stil
    .setImage(imageUrl)
    .setFooter({ text: 'Nordic Frontline • Roadmap overview' })
    .setTimestamp(new Date());

  await interaction.reply({ embeds: [embed] });
});

client.login(process.env.DISCORD_TOKEN);
