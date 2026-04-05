import { Client, GatewayIntentBits } from "discord.js";
import "dotenv/config";
import fetch from "node-fetch";

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

client.once("ready", () => {
  console.log(`Logged in as ${client.user.tag}`);
});

client.on("interactionCreate", async interaction => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === "ping") {
    await interaction.reply("Pong!");
  }

  // /start
  if (interaction.commandName === "start") {
    await interaction.reply("サーバーを起動します…");

    const serviceId = process.env.SERVICE_ID;
    const url = `https://api.nitrado.net/services/${serviceId}/gameservers/start`;

    const res = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.NITRADO_TOKEN}`
      }
    });

    const json = await res.json();

    if (json.status === "success") {
      await interaction.followUp("起動コマンドを送信しました！");
    } else {
      await interaction.followUp("起動に失敗しました…");
    }
  }

  // /stop
  if (interaction.commandName === "stop") {
    await interaction.reply("サーバーを停止します…");

    const serviceId = process.env.SERVICE_ID;
    const url = `https://api.nitrado.net/services/${serviceId}/gameservers/stop`;

    const res = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.NITRADO_TOKEN}`
      }
    });

    const json = await res.json();

    if (json.status === "success") {
      await interaction.followUp("停止コマンドを送信しました！");
    } else {
      await interaction.followUp("停止に失敗しました…");
    }
  }

    // /restart
  if (interaction.commandName === "restart") {
    await interaction.reply("サーバーを再起動します…");

    const serviceId = process.env.SERVICE_ID;
    const url = `https://api.nitrado.net/services/${serviceId}/gameservers/restart`;

    const res = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.NITRADO_TOKEN}`
      }
    });

    const json = await res.json();

    if (json.status === "success") {
      await interaction.followUp("再起動コマンドを送信しました！");
    } else {
      await interaction.followUp("再起動に失敗しました…");
    }
  }
  
  // /status
  if (interaction.commandName === "status") {
    await interaction.reply("サーバーの状態を取得しています…");

    const serviceId = process.env.SERVICE_ID;
    const url = `https://api.nitrado.net/services/${serviceId}/gameservers`;

    const res = await fetch(url, {
      headers: {
        Authorization: `Bearer ${process.env.NITRADO_TOKEN}`
      }
    });

    const json = await res.json();

    if (json.status !== "success") {
      return interaction.followUp("状態の取得に失敗しました…");
    }

    const server = json.data.gameserver;
    const state = server.status;
    const players = server.query?.player_current ?? "不明";
    const maxPlayers = server.query?.player_max ?? "不明";
    const serverName = server.query?.server_name ?? "不明";
    const mapName = server.query?.map ?? "不明";

    await interaction.followUp(
      `**サーバー名:** ${serverName}\n` +
      `**状態:** ${state}\n` +
      `**マップ:** ${mapName}\n` +
      `**プレイヤー:** ${players} / ${maxPlayers}`
    );
  }
});

client.login(process.env.TOKEN);