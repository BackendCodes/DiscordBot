const dotenv = require("dotenv");
dotenv.config();
const {Client,GatewayIntentBits} = require('discord.js')
// import { Client, GatewayIntentBits } from 'discord.js';
const client = new Client({ intents: [GatewayIntentBits.Guilds,GatewayIntentBits.GuildMessages,GatewayIntentBits.MessageContent] });

client.on('messageCreate', (message) => {

    if(message.author.bot) return;

    if(message.content.startsWith('create')){
        const url = message.content.split('create')[1]
        return message.reply({
            content: "Generating Short id for" + url,
        })
    }
    console.log(message.content);
   message.reply({
    content:`Hello ${message.author.username} i am bot`
   })    

});

client.on('interactionCreate',interaction=>{
    interaction.reply("pong!!")
})


client.login(process.env.DISCORD_TOKEN);