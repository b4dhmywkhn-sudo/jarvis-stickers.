
const { create } = require('@open-wa/wa-automate');

create({
  sessionId: 'jarvis-stickers',
  multiDevice: true
}).then((client) => {
  console.log('Jarvis Stickers está online!');

  client.onMessage(async (message) => {
    if (message.body === '!menu') {
      await client.sendText(
        message.from,
        '🤖 JARVIS STICKERS\n\nEnvie um vídeo e depois mande !som.'
      );
    }
  });
});
