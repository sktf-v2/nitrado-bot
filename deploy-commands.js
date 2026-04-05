import { REST, Routes, SlashCommandBuilder } from "discord.js";
import "dotenv/config";

const commands = [
  new SlashCommandBuilder()
    .setName("ping")
    .setDescription("Replies with Pong!"),
  new SlashCommandBuilder()
    .setName("start")
    .setDescription("Nitradoサーバーを起動します"),
  new SlashCommandBuilder()
    .setName("stop")
    .setDescription("Nitradoサーバーを停止します"),
  new SlashCommandBuilder()
    .setName("restart")
    .setDescription("Nitradoサーバーを再起動します"),
  new SlashCommandBuilder()
    .setName("status")
    .setDescription("Nitradoサーバーの状態を表示します")
].map(cmd => cmd.toJSON());

const rest = new REST({ version: "10" }).setToken(process.env.TOKEN);

async function main() {
  try {
    console.log("Registering slash commands...");
    await rest.put(
      Routes.applicationCommands(process.env.CLIENT_ID),
      { body: commands }
    );
    console.log("Slash commands registered!");
  } catch (err) {
    console.error(err);
  }
}

main();
