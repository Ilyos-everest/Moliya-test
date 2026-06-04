const { Telegraf } = require("telegraf");
const questions = require("./questions");
const express = require("express");

// ─── KEEP-ALIVE SERVER (Render free tier) ────────────────
const app = express();
const PORT = process.env.PORT || 3000;
app.get("/", (req, res) => res.send("🤖 Quiz Bot is running!"));
app.listen(PORT, () => console.log(`✅ Web server running on port ${PORT}`));

const bot = new Telegraf(process.env.BOT_TOKEN);

// State storage
const sessions = {}; // userId -> solo session
const groupSessions = {}; // chatId -> group session

const QUESTION_TIMEOUT = 60; // seconds per question

// ─── HELPERS ────────────────────────────────────────────

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

function getRandomQuestions(count = 100) {
  return shuffle(questions).slice(0, count);
}

function formatResult(session) {
  const total = session.questions.length;
  const correct = session.correct;
  const wrong = session.wrong;
  const missed = session.missed;
  const elapsed = ((Date.now() - session.startTime) / 1000).toFixed(1);

  return (
    `🏁 The quiz has finished!\n\n` +
    `You answered *${total}* question${total > 1 ? "s" : ""}:\n\n` +
    `✅ Correct – *${correct}*\n` +
    `❌ Wrong – *${wrong}*\n` +
    `⏳ Missed – *${missed}*\n` +
    `🕐 *${elapsed} sec*`
  );
}

function getRankEmoji(place) {
  if (place === 1) return "🥇";
  if (place === 2) return "🥈";
  if (place === 3) return "🥉";
  return "🏅";
}

// ─── SOLO QUIZ ───────────────────────────────────────────

async function startSoloQuiz(ctx, userId, chatId) {
  sessions[userId] = {
    questions: getRandomQuestions(100),
    index: 0,
    correct: 0,
    wrong: 0,
    missed: 0,
    startTime: Date.now(),
    pollIds: {},
    timer: null,
    chatId,
  };

  await ctx.reply(
    "✅ Quiz started! You have *20 seconds* per question.\nSend /stop to quit.",
    { parse_mode: "Markdown" }
  );

  await sendSoloQuestion(ctx, userId);
}

async function sendSoloQuestion(ctx, userId) {
  const session = sessions[userId];
  if (!session) return;

  const q = session.questions[session.index];
  const num = session.index + 1;
  const total = session.questions.length;

  const labels = ["A", "B", "C", "D"];
  const optionTexts = q.options.map((opt, i) => `${labels[i]}) ${opt}`);

  try {
    const msg = await ctx.telegram.sendPoll(session.chatId, `[${num}/${total}] ${q.question}`, optionTexts, {
      is_anonymous: false,
      type: "quiz",
      correct_option_id: q.answer,
      open_period: QUESTION_TIMEOUT,
    });

    session.pollIds[msg.poll.id] = userId;
    session.currentPollMsgId = msg.message_id;

    // Auto-advance after timeout
    session.timer = setTimeout(async () => {
      const s = sessions[userId];
      if (!s || s.index >= s.questions.length) return;
      if (s.currentPollMsgId === msg.message_id) {
        s.missed++;
        s.index++;
        if (s.index < s.questions.length) {
          await sendSoloQuestion(ctx, userId);
        } else {
          await endSoloQuiz(ctx, userId);
        }
      }
    }, (QUESTION_TIMEOUT + 1) * 1000);
  } catch (e) {
    console.error("Poll error:", e.message);
  }
}

async function endSoloQuiz(ctx, userId) {
  const session = sessions[userId];
  if (!session) return;

  if (session.timer) clearTimeout(session.timer);

  const resultText = formatResult(session);

  await ctx.telegram.sendMessage(session.chatId, resultText, {
    parse_mode: "Markdown",
    reply_markup: {
      inline_keyboard: [
        [{ text: "🔄 Try again", callback_data: "solo_retry" }],
        [{ text: "📊 Share quiz", callback_data: "share" }],
      ],
    },
  });

  delete sessions[userId];
}

// ─── GROUP QUIZ ──────────────────────────────────────────

async function startGroupQuiz(ctx, chatId) {
  groupSessions[chatId] = {
    questions: getRandomQuestions(10),
    index: 0,
    scores: {}, // userId -> { name, correct, wrong, missed, time }
    startTime: Date.now(),
    pollIds: {},
    timer: null,
    active: true,
  };

  await ctx.reply(
    "🎯 *Group Quiz Started!*\nAnswer fast — 20 seconds per question!",
    { parse_mode: "Markdown" }
  );

  await sendGroupQuestion(ctx, chatId);
}

async function sendGroupQuestion(ctx, chatId) {
  const session = groupSessions[chatId];
  if (!session || !session.active) return;

  const q = session.questions[session.index];
  const num = session.index + 1;
  const total = session.questions.length;

  const labels = ["A", "B", "C", "D"];
  const optionTexts = q.options.map((opt, i) => `${labels[i]}) ${opt}`);

  try {
    const msg = await ctx.telegram.sendPoll(chatId, `[${num}/${total}] ${q.question}`, optionTexts, {
      is_anonymous: false,
      type: "quiz",
      correct_option_id: q.answer,
      open_period: QUESTION_TIMEOUT,
    });

    session.pollIds[msg.poll.id] = chatId;
    session.currentPollMsgId = msg.message_id;

    session.timer = setTimeout(async () => {
      const s = groupSessions[chatId];
      if (!s || !s.active) return;
      s.index++;
      if (s.index < s.questions.length) {
        await sendGroupQuestion(ctx, chatId);
      } else {
        await endGroupQuiz(ctx, chatId);
      }
    }, (QUESTION_TIMEOUT + 1) * 1000);
  } catch (e) {
    console.error("Group poll error:", e.message);
  }
}

async function endGroupQuiz(ctx, chatId) {
  const session = groupSessions[chatId];
  if (!session) return;

  if (session.timer) clearTimeout(session.timer);
  session.active = false;

  const scores = Object.values(session.scores);
  const total = session.questions.length;

  if (scores.length === 0) {
    await ctx.telegram.sendMessage(chatId, "🏁 Quiz finished! No one answered.");
    delete groupSessions[chatId];
    return;
  }

  scores.sort((a, b) => b.correct - a.correct || a.time - b.time);

  let leaderboard = `🏁 *Quiz Finished!*\n\n📊 *Leaderboard:*\n\n`;
  scores.forEach((s, i) => {
    const emoji = getRankEmoji(i + 1);
    leaderboard += `${emoji} *${s.name}* — ✅${s.correct} ❌${s.wrong} ⏳${s.missed}\n`;
  });

  await ctx.telegram.sendMessage(chatId, leaderboard, {
    parse_mode: "Markdown",
    reply_markup: {
      inline_keyboard: [
        [{ text: "🔄 Play again", callback_data: "group_retry" }],
      ],
    },
  });

  delete groupSessions[chatId];
}

// ─── POLL ANSWER HANDLER ─────────────────────────────────

bot.on("poll_answer", async (ctx) => {
  const pollId = ctx.pollAnswer.poll_id;
  const userId = ctx.pollAnswer.user.id;
  const userName = ctx.pollAnswer.user.first_name || "User";
  const chosen = ctx.pollAnswer.option_ids[0];

  // Solo
  const session = sessions[userId];
  if (session && session.pollIds[pollId] === userId) {
    if (session.timer) clearTimeout(session.timer);

    const q = session.questions[session.index];
    if (chosen === q.answer) {
      session.correct++;
    } else {
      session.wrong++;
    }

    session.index++;
    if (session.index < session.questions.length) {
      await sendSoloQuestion({ telegram: ctx.telegram }, userId);
    } else {
      await endSoloQuiz({ telegram: ctx.telegram }, userId);
    }
    return;
  }

  // Group
  for (const [chatId, gsession] of Object.entries(groupSessions)) {
    if (gsession.pollIds[pollId] === chatId) {
      if (!gsession.scores[userId]) {
        gsession.scores[userId] = {
          name: userName,
          correct: 0,
          wrong: 0,
          missed: 0,
          time: Date.now() - gsession.startTime,
        };
      }
      const q = gsession.questions[gsession.index];
      if (chosen === q.answer) {
        gsession.scores[userId].correct++;
      } else {
        gsession.scores[userId].wrong++;
      }
      break;
    }
  }
});

// ─── COMMANDS ────────────────────────────────────────────

bot.start(async (ctx) => {
  const isGroup = ctx.chat.type !== "private";

  await ctx.reply(
    `👋 Welcome to *Business English Quiz Bot*!\n\n` +
    `📚 *100 questions* on Business English topics.\n\n` +
    (isGroup
      ? `👥 Use /quiz to start a group quiz!\n`
      : `👤 Use /quiz to start a solo quiz!\n`) +
    `\nSend /help for more info.`,
    {
      parse_mode: "Markdown",
      reply_markup: {
        inline_keyboard: [
          [{ text: "▶️ Start Quiz", callback_data: "start_quiz" }],
          [{ text: "ℹ️ Help", callback_data: "help" }],
        ],
      },
    }
  );
});

bot.help((ctx) => {
  ctx.reply(
    `📖 *Commands:*\n\n` +
    `/start – Welcome screen\n` +
    `/quiz – Start a quiz (solo or group)\n` +
    `/stop – Stop current quiz\n` +
    `/help – Show this message\n\n` +
    `*How it works:*\n` +
    `• 10 random questions per round\n` +
    `• 20 seconds per question\n` +
    `• Telegram quiz polls (A/B/C/D)\n` +
    `• Results shown at the end`,
    { parse_mode: "Markdown" }
  );
});

bot.command("quiz", async (ctx) => {
  const userId = ctx.from.id;
  const chatId = ctx.chat.id;
  const isGroup = ctx.chat.type !== "private";

  if (isGroup) {
    if (groupSessions[chatId]) {
      return ctx.reply("⚠️ A quiz is already running! Send /stop to end it.");
    }
    await startGroupQuiz(ctx, chatId);
  } else {
    if (sessions[userId]) {
      return ctx.reply("⚠️ You already have an active quiz! Send /stop to end it.");
    }
    await startSoloQuiz(ctx, userId, chatId);
  }
});

bot.command("stop", async (ctx) => {
  const userId = ctx.from.id;
  const chatId = ctx.chat.id;
  const isGroup = ctx.chat.type !== "private";

  if (isGroup && groupSessions[chatId]) {
    if (groupSessions[chatId].timer) clearTimeout(groupSessions[chatId].timer);
    delete groupSessions[chatId];
    return ctx.reply("🛑 Group quiz stopped.");
  }

  if (sessions[userId]) {
    if (sessions[userId].timer) clearTimeout(sessions[userId].timer);
    const result = formatResult(sessions[userId]);
    delete sessions[userId];
    return ctx.reply(`🛑 Quiz stopped.\n\n${result}`, { parse_mode: "Markdown" });
  }

  ctx.reply("❌ No active quiz found.");
});

// ─── CALLBACKS ───────────────────────────────────────────

bot.action("start_quiz", async (ctx) => {
  await ctx.answerCbQuery();
  const userId = ctx.from.id;
  const chatId = ctx.chat.id;
  const isGroup = ctx.chat.type !== "private";

  if (isGroup) {
    if (groupSessions[chatId]) return ctx.reply("⚠️ A quiz is already running!");
    await startGroupQuiz(ctx, chatId);
  } else {
    if (sessions[userId]) return ctx.reply("⚠️ You already have an active quiz!");
    await startSoloQuiz(ctx, userId, chatId);
  }
});

bot.action("solo_retry", async (ctx) => {
  await ctx.answerCbQuery();
  const userId = ctx.from.id;
  const chatId = ctx.chat.id;
  if (sessions[userId]) return ctx.reply("⚠️ Quiz already running!");
  await startSoloQuiz(ctx, userId, chatId);
});

bot.action("group_retry", async (ctx) => {
  await ctx.answerCbQuery();
  const chatId = ctx.chat.id;
  if (groupSessions[chatId]) return ctx.reply("⚠️ Quiz already running!");
  await startGroupQuiz(ctx, chatId);
});

bot.action("share", async (ctx) => {
  await ctx.answerCbQuery("Share this bot with friends! 🎓");
});

bot.action("help", async (ctx) => {
  await ctx.answerCbQuery();
  ctx.reply(
    `📖 *Commands:*\n\n/quiz – Start quiz\n/stop – Stop quiz\n/help – Help`,
    { parse_mode: "Markdown" }
  );
});

// ─── START ───────────────────────────────────────────────

process.once("SIGINT", () => bot.stop("SIGINT"));
process.once("SIGTERM", () => bot.stop("SIGTERM"));

bot.launch({ dropPendingUpdates: true }).then(() => {
  console.log("🤖 Quiz Bot started!");
}).catch((err) => {
  console.error("❌ Failed to start:", err.message);
});
