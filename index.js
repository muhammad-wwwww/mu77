const { Telegraf, Markup } = require('telegraf');
const express = require('express');

const BOT_TOKEN = process.env.BOT_TOKEN;
if (!BOT_TOKEN) throw new Error('BOT_TOKEN environment variable is required');

const bot = new Telegraf(BOT_TOKEN);
const app = express();
app.get('/', (_, res) => res.send('Xizmatlar bot ishlayapti ✅'));
app.get('/health', (_, res) => res.json({ ok: true }));

const menu = () => Markup.keyboard([
  ['📝 CV tayyorlash', '💻 Dasturlash yordam'],
  ['📚 Pullik testlar', '📄 Materiallar'],
  ['📦 Buyurtmalarim', '📞 Admin bilan bog‘lanish']
]).resize();

bot.start(async (ctx) => {
  await ctx.reply(
    `Assalomu alaykum! 👋\n\n` +
    `🤖 Xizmatlar Botiga xush kelibsiz.\n\n` +
    `Bu yerda haqiqiy xizmatlar buyurtma qilishingiz mumkin.\n` +
    `Narx va xizmat shartlari oldindan ko‘rsatiladi.`, menu()
  );
});

bot.hears('📝 CV tayyorlash', ctx => ctx.reply(
  '📝 CV tayyorlash\n\nProfessional CV tayyorlash xizmati.\n\n💰 Boshlang‘ich narx: 15 000 so‘m\n\nBuyurtma berish uchun /buyurtma yozing.'
));

bot.hears('💻 Dasturlash yordam', ctx => ctx.reply(
  '💻 HTML / CSS / JavaScript yordam\n\nKoddagi xatolarni topish, tushuntirish va kichik loyihalar bo‘yicha yordam.\n\n💰 Narx: vazifaga qarab kelishiladi.\n\nBuyurtma berish uchun /buyurtma yozing.'
));

bot.hears('📚 Pullik testlar', ctx => ctx.reply(
  '📚 Pullik testlar\n\nHTML, CSS va JavaScript bo‘yicha testlar tayyorlanadi.\n\n🎁 Namuna testlar keyin qo‘shiladi.\n💰 Pullik paket narxi keyin belgilanadi.\n\nHozircha to‘lov qilmang — to‘lov tizimi rasmiy ulangandan keyin yoqiladi.'
));

bot.hears('📄 Materiallar', ctx => ctx.reply(
  '📄 Tayyor materiallar\n\nHTML, CSS, JavaScript va frontend bo‘yicha foydali materiallar.\n\nBuyurtma uchun /buyurtma yozing.'
));

bot.command('buyurtma', ctx => ctx.reply(
  '📦 Buyurtma berish\n\nQuyidagi ko‘rinishda yuboring:\n\nXizmat: CV\nIsm: Muhammad\nIzoh: ...\n\n⚠️ Karta paroli, SMS-kod yoki boshqa maxfiy ma’lumotlarni yubormang.'
));

bot.hears('📦 Buyurtmalarim', ctx => ctx.reply('📦 Hozircha buyurtmalar tarixi funksiyasi tayyorlanmoqda.'));
bot.hears('📞 Admin bilan bog‘lanish', ctx => ctx.reply('📞 Admin: @YOUR_USERNAME\n\nBu joyga keyin o‘zingizning Telegram username’ingizni qo‘yamiz.'));
bot.help(ctx => ctx.reply('ℹ️ Yordam\n\n/start — asosiy menyu\n/buyurtma — buyurtma berish\n\nBot faqat haqiqiy xizmatlarni taklif qiladi.'));

bot.catch((err) => console.error('Bot error:', err));

bot.launch().then(() => console.log('Bot started'));
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Health server listening on ${PORT}`));

process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));