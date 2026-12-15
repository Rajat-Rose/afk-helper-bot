const mineflayer = require('mineflayer');

function createBot() {
  const host = process.env.MC_HOST || 'modvidmaker.mcsh.gg';
  const port = Number(process.env.MC_PORT || 25565);
  const username = process.env.BOT_NAME || 'AFK_Helper';

  const bot = mineflayer.createBot({
    host,
    port,
    username,
    auth: 'offline',
    version: '1.21.1',
    physicsEnabled: false
  });

  bot.on('spawn', () => {
    console.log(`${username} spawned at:`, bot.entity?.position);
  });

  bot.on('kicked', (reason) => console.log('Kicked:', reason));
  bot.on('error', (err) => console.log('Error:', err.message));

  bot.on('end', () => {
    console.log('Disconnected. Reconnecting in 30s...');
    setTimeout(createBot, 30000);
  });
}

createBot();
