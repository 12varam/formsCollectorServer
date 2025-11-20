import { Telegraf } from "telegraf";
import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "./models/userModel.js";

dotenv.config();

const bot = new Telegraf(process.env.BOTFATHER_TOKEN);

mongoose.connect(process.env.MONGO_URL)
    .then(() => console.log("MongoDB подключена!"))
    .catch(err => console.error("Ошибка подключения MongoDB:", err));

bot.start((ctx) => {
    ctx.reply("Бот работает! 👋");
    console.log("Пользователь нажал /start:", ctx.from.username);
});

const sendNewApplications = async () => {
    try {
        const newUsers = await User.find({ sent: false });
        for (let user of newUsers) {
            const message = `Новая заявка:\nИмя: ${user.name}\nТелефон: ${user.phoneNumber}\nРегион: ${user.region}\n${user.medicine}`;
            await bot.telegram.sendMessage(process.env.CHAT_ID, message);
            user.sent = true;
            await user.save();
            console.log("Заявка отправлена в Telegram:", user.name);
        }
    } catch (err) {
        console.error("Ошибка при отправке заявок:", err);
    }
};

setInterval(sendNewApplications, 5000);

(async () => {
    try {
        await bot.launch({ dropPendingUpdates: true });
        console.log("Бот запущен и готов к работе!");
    } catch (err) {
        console.error("Ошибка запуска бота:", err);
    }
})();

process.on("unhandledRejection", (err) => {
    console.error("Необработанная ошибка бота:", err);
});