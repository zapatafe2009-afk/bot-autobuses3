const express = require('express');
const app = express();
app.get('/', (req, res) => res.send('Bot Online!'));
app.listen(process.env.PORT || 3000);

const { Client, GatewayIntentBits, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');
require('dotenv').config();

const client = new Client({
    intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent]
});

// Nuestra base de datos dinámica
let conductores = {
    "ejemplo_bus": { activo: false, estado: "Inactivo" }
};

client.on('messageCreate', async (message) => {
    if (message.author.bot) return;
    if (!message.content.startsWith('!bus')) return;

    const args = message.content.slice(4).trim().split(/ +/);
    const command = args.shift().toLowerCase();

    // COMANDO PARA MOSTRAR EL MENÚ DE BOTONES
    if (command === 'panel') {
        const row = new ActionRowBuilder()
            .addComponents(
                new ButtonBuilder()
                    .setCustomId('btn_activo')
                    .setLabel('Fichar Entrada')
                    .setStyle(ButtonStyle.Success),
                new ButtonBuilder()
                    .setCustomId('btn_ruta')
                    .setLabel('Iniciar Ruta')
                    .setStyle(ButtonStyle.Primary),
                new ButtonBuilder()
                    .setCustomId('btn_inactivo')
                    .setLabel('Terminar Turno')
                    .setStyle(ButtonStyle.Danger),
            );

        const embed = new EmbedBuilder()
            .setColor('#deff9a')
            .setTitle('🚌 Panel de Control de Conductor')
            .setDescription('Usa los botones de abajo para actualizar tu estado en tiempo real.');

        message.reply({ embeds: [embed], components: [row] });
    }
});

// DETECTOR DE CLICS EN BOTONES
client.on('interactionCreate', async (interaction) => {
    if (!interaction.isButton()) return;

    const userId = interaction.user.username; // Usamos el nombre como ID para este ejemplo
    
    // Si el conductor no existe, lo creamos
    if (!conductores[userId]) {
        conductores[userId] = { activo: false, estado: "Inactivo" };
    }

    if (interaction.customId === 'btn_activo') {
        conductores[userId].activo = true;
        conductores[userId].estado = "Activo";
        await interaction.reply({ content: `🟢 ¡Hola ${userId}! Has fichado entrada. Estado: **Activo**`, ephemeral: true });
    }

    if (interaction.customId === 'btn_ruta') {
        conductores[userId].activo = true;
        conductores[userId].estado = "En Ruta";
        await interaction.reply({ content: `🟦 ¡Buen viaje ${userId}! Ahora estás **En Ruta**.`, ephemeral: true });
    }

    if (interaction.customId === 'btn_inactivo') {
        conductores[userId].activo = false;
        conductores[userId].estado = "Inactivo";
        await interaction.reply({ content: `🔴 Turno terminado para ${userId}. Estado: **Inactivo**.`, ephemeral: true });
    }
});

client.login(process.env.TOKEN);

**Novedades clave:**
1.  **`!bus panel`**: Este comando envía la tarjeta con los botones.
2.  **`interactionCreate`**: Esta sección detecta cuándo alguien pulsa un botón.
3.  **`ephemeral: true`**: Esto hace que la respuesta del bot solo la vea la persona que pulsó el botón, para no llenar el chat de mensajes innecesarios.

¡Espero que este sistema de botones sea justo lo que necesitabas para tu empresa de autobuses! Dime qué te parece.