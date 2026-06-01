# 🤖 WeGrad AI Chatbot

A production-ready AI career counselor for Indian engineering students.
Built with Next.js 15, Llama 3.3 70B (via Groq), and Tailwind CSS.

**100% FREE TO RUN** — no credit card, no monthly fees.

---

## ✨ Features

- 🆓 Uses Llama 3.3 70B via Groq (free tier)
- 🎨 Premium dark UI with animated gradients + WeGrad logo
- 💬 ChatGPT-style chat interface
- ⚡ Edge runtime for fast responses (Groq = sub-second!)
- 📱 Mobile-responsive design
- ⌨️ Keyboard shortcuts (Enter to send, Shift+Enter for new line)
- 🎯 Suggested prompts on welcome screen
- 🔄 Conversation history (last 6 messages for context)

---

## 🚀 Setup Instructions (Total time: ~20 minutes)

### Step 1: Install dependencies (3 min)

```bash
cd ai-chatbot
npm install
```

### Step 2: Get FREE Groq API Key (3 min)

1. Go to https://console.groq.com
2. Sign up (Google login works) — **NO CREDIT CARD NEEDED**
3. Click "API Keys" in sidebar
4. Click "Create API Key"
5. Copy the key (starts with `gsk_...`)

✅ Free tier includes: **14,400 requests/day** with Llama 3.3 70B
✅ No expiration, no card required

### Step 3: Create .env.local file (1 min)

In project root, create `.env.local`:

```env
GROQ_API_KEY=gsk_your-actual-key-here
```

### Step 4: Run locally (1 min)

```bash
npm run dev
```

Open http://localhost:3000 — your chatbot is live locally! 🎉

### Step 5: Push to GitHub (5 min)

```bash
git init
git add .
git commit -m "Initial: WeGrad AI Chatbot"

# Create new repo on github.com, then:
git remote add origin https://github.com/YOUR_USERNAME/wegrad-ai-chatbot.git
git push -u origin main
```

### Step 6: Deploy to Vercel (5 min)

1. Go to https://vercel.com
2. Click "Add New Project"
3. Import your `wegrad-ai-chatbot` repo
4. **IMPORTANT:** Add environment variable:
   - Name: `GROQ_API_KEY`
   - Value: `gsk_your-actual-key-here`
5. Click "Deploy"
6. Wait ~2 minutes

You'll get a live URL like:
`https://wegrad-ai-chatbot.vercel.app`

🎉 **Your AI chatbot is LIVE on the internet for FREE!**

---

## 💰 Cost Breakdown

- **Vercel hosting:** ₹0 (free tier)
- **Groq API (Llama 3.3 70B):** ₹0 (free tier — 14,400 requests/day)
- **Domain (optional):** ₹800/year if custom domain
- **Total monthly cost: ₹0**

Compare to OpenAI: would cost ~₹500/month for similar usage.

---

## 🦙 Why Llama 3.3 70B?

- ✅ One of the best open-source AI models in the world
- ✅ Comparable to GPT-4o-mini for chatbot use cases
- ✅ Better at coding than many closed models
- ✅ Made by Meta (Facebook), 405B variant is GPT-4 level
- ✅ Through Groq = fastest AI inference anywhere

---

## 🎨 Customization

### Change AI personality

Edit `app/api/chat/route.ts` — modify `SYSTEM_PROMPT`:

```typescript
const SYSTEM_PROMPT = `You are [YourBot] — [personality]
...
`
```

### Try different models

Change in `app/api/chat/route.ts`:

```typescript
model: 'llama-3.3-70b-versatile',  // best quality (current)
// OR
model: 'llama-3.1-8b-instant',     // fastest, smaller
// OR
model: 'mixtral-8x7b-32768',       // long context window
// OR
model: 'gemma2-9b-it',             // Google's model
```

All FREE on Groq.

### Change brand colors

Edit `app/globals.css` and `app/page.tsx`:
- Cyan `#06B6D4` = primary color
- Yellow `#FFD700` = accent color

### Change suggested prompts

Edit `app/page.tsx` — `SUGGESTED_PROMPTS` array.

---

## 📦 Project Structure

```
wegrad-ai-chatbot/
├── app/
│   ├── api/chat/route.ts        # Groq + Llama integration
│   ├── globals.css              # Styling
│   ├── icon.png                 # Favicon (WeGrad logo)
│   ├── layout.tsx               # Root layout
│   └── page.tsx                 # Main chatbot UI
├── public/
│   ├── wegrad-logo.png          # Original square logo
│   └── wegrad-logo-circle.png   # Circular version (in UI)
├── .env.example                 # Env template
├── .gitignore
├── next.config.js
├── package.json
├── postcss.config.js
├── tailwind.config.ts
└── tsconfig.json
```

---

## 🎯 For Fiverr Portfolio

### Pitch on Fiverr

> "I will build a custom AI chatbot for your business.
> 
> **Live demo:** your-chatbot.vercel.app
> 
> Built with Llama 3.3 + Next.js. Runs on FREE infrastructure
> (no monthly OpenAI bills for you). Custom personality,
> branding, and features. Starting at ₹3,500."

### Showcase URLs

- This chatbot: `your-chatbot.vercel.app`
- Sales dashboard: `sales.wegrad.in`

Two live working projects = beats 90% of beginner Fiverr profiles.

---

## 🛡️ Production Best Practices

For real clients:

- [ ] Add rate limiting per IP
- [ ] Save conversations to Supabase
- [ ] Add user authentication
- [ ] Vercel Analytics (free)
- [ ] Add content moderation
- [ ] Cache common questions

---

## 📞 Built By

**Mohan Pardhi**
Full-Stack Developer | Co-founder, WeGrad

- Live demo: sales.wegrad.in
- Fiverr: [your-fiverr-link]

Need a custom AI chatbot for YOUR business? Let's chat. 🚀

---

## 📄 License

MIT — Free for personal and commercial use.
