import dotenv from 'dotenv';
dotenv.config();

const required = ['BOT_TOKEN', 'CHANNEL_ID', 'ADMIN_CHAT_ID', 'DATABASE_URL'];
for (const key of required) {
    if (!process.env[key]) throw new Error(`Missing required env var: ${key}`);
}
export const config = {
    botToken: process.env.BOT_TOKEN!,
    channelId: process.env.CHANNEL_ID!,
    adminChatId: process.env.ADMIN_CHAT_ID!,
    databaseUrl: process.env.DATABASE_URL!,
};