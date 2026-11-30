// Quiz Bot — Telegram quiz (poll) bot, Render uchun.
// Muhit o'zgaruvchisi: BOT_TOKEN (yoki TELEGRAM_TOKEN / TOKEN)
const TelegramBot = require('node-telegram-bot-api');
const express = require('express');
const questions = require('./questions');

const TOKEN = process.env.BOT_TOKEN || process.env.TELEGRAM_TOKEN || process.env.TOKEN;
if (!TOKEN) { console.error('BOT_TOKEN topilmadi'); process.exit(1); }

const bot = new TelegramBot(TOKEN, { polling: true });
const PER_SESSION = questions.length; // hamma savol (933 ta), tasodifiy tartibda

// Telegram quiz-poll limitlari
const MAX_Q = 300;
const MAX_OPT = 100;
const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];

const sessions = new Map(); // chatId -> { order, idx, score, total, pollId, correct }
const pollToChat = new Map(); // pollId -> chatId

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Savolni yuborish. Limitdan uzun bo'lsa: matn xabar + A/B/C/D harfli poll.
async function sendQuestion(chatId, s) {
  const item = questions[s.order[s.idx]];
  // variantlarni aralashtirib, to'g'ri javob o'rnini kuzatamiz
  // variantlar tartibi questions.js faylida allaqachon tasodifiy qilingan
  const opts = item.options;
  const correct = item.answer;

  const head = `Savol ${s.idx + 1}/${s.total}`;
  const tooLong = item.question.length > MAX_Q - 25 || opts.some((o) => o.length > MAX_OPT);

  let pollQuestion, pollOptions;
  if (tooLong) {
    const text = `${head}\n\n${item.question}\n\n` + opts.map((o, i) => `${LETTERS[i]}) ${o}`).join('\n');
    await bot.sendMessage(chatId, text.slice(0, 4000));
    pollQuestion = 'Javobni tanlang:';
    pollOptions = opts.map((_, i) => LETTERS[i]);
  } else {
    pollQuestion = `${head}. ${item.question}`.slice(0, MAX_Q);
    pollOptions = opts;
  }

  const msg = await bot.sendPoll(chatId, pollQuestion, pollOptions, {
    type: 'quiz',
    correct_option_id: correct,
    is_anonymous: false,
  });
  s.pollId = msg.poll.id;
  s.correct = correct;
  pollToChat.set(msg.poll.id, chatId);
}

// Bitta savol xato bersa ham qotib qolmaydi — keyingisiga o'tadi
async function next(chatId) {
  const s = sessions.get(chatId);
  if (!s) return;
  while (s.idx < s.total) {
    try {
      await sendQuestion(chatId, s);
      return;
    } catch (e) {
      console.error(`Savol xatosi (#${s.order[s.idx]}):`, e.message);
      s.idx++;
    }
  }
  await bot.sendMessage(chatId, `🏁 Tugadi! Natija: ${s.score}/${s.total}\n\nYana boshlash: /quiz`);
  sessions.delete(chatId);
}

bot.onText(/^\/start/, (m) =>
  bot.sendMessage(m.chat.id, `Salom! 👋 Testni boshlash uchun /quiz ni bosing.\nBazada ${questions.length} ta savol bor.\nTo'xtatish: /stop`)
);

bot.onText(/^\/quiz/, (m) => {
  const order = shuffle(questions.map((_, i) => i)).slice(0, PER_SESSION);
  sessions.set(m.chat.id, { order, idx: 0, score: 0, total: order.length, pollId: null, correct: null });
  next(m.chat.id);
});

bot.onText(/^\/stop/, (m) => {
  const s = sessions.get(m.chat.id);
  sessions.delete(m.chat.id);
  bot.sendMessage(m.chat.id, s ? `To'xtatildi. Natija: ${s.score}/${s.idx}` : 'Faol test yo\'q. /quiz');
});

bot.on('poll_answer', async (a) => {
  const chatId = pollToChat.get(a.poll_id);
  const s = chatId && sessions.get(chatId);
  if (!s || s.pollId !== a.poll_id) return;
  pollToChat.delete(a.poll_id);
  if (a.option_ids[0] === s.correct) s.score++;
  s.idx++;
  setTimeout(() => next(chatId), 800);
});

bot.on('polling_error', (e) => console.error('Polling error:', e.message));
process.on('unhandledRejection', (e) => console.error('Unhandled:', e && e.message));

// Render uchun web server (port) + uxlab qolmasligi uchun ping manzili
const app = express();
app.get('/', (_, res) => res.send('Quiz bot ishlayapti'));
app.listen(process.env.PORT || 10000, () => console.log('✅ Web server running'));
console.log(`🤖 Quiz Bot started! Savollar: ${questions.length}`);
