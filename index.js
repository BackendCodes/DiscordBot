const dotenv = require("dotenv");
dotenv.config();
const { Client, GatewayIntentBits } = require("discord.js");
// import { Client, GatewayIntentBits } from 'discord.js';
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

client.on("messageCreate", async (message) => {
  if (message.author.bot) return;

  if (message.content.startsWith("create")) {
    const url = message.content.split("create")[1].trim();

    console.log(url);

    message.reply({
      content: "Hola",
    });

    try {
      const response = await fetch(
        "https://urlshortner-5fj1.onrender.com/url/discord",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            url: url,
          }),
        }
      );

      // Always check if the response is OK
      if (!response.ok) {
        throw new Error("Network response was not ok: " + response.status);
      }

      // Convert response to JSON
      const data = await response.json();

       console.log("Server response:", data);

    } catch (error) {
      message.reply({
        content: error.message,
      });
    }

    return message.reply({
      content: "Generating Short id for" + url,
    });
  }
  console.log(message.content);
  message.reply({
    content: `Hello ${message.author.username} i am bot`,
  });
});

client.on("interactionCreate", (interaction) => {
  interaction.reply("pong!!");
});

client.login(process.env.DISCORD_TOKEN);
