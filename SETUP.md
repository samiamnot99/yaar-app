# Yaar Setup Guide 🌶️
## No terminal needed — all done in the browser

---

## Step 1: Put the files on GitHub

1. Go to **github.com** and sign in (or create a free account)
2. Click the **+** icon top right → **New repository**
3. Name it `yaar-app`, keep it **Public**, click **Create repository**
4. On the next page, click **"uploading an existing file"** (small link under the code box)
5. Drag and drop ALL THREE files:
   - `index.html`
   - `package.json`
   - `vercel.json`
   - The folder `api/` → drag `api/chat.js` too
6. Click **Commit changes**

> 💡 For the `api` folder: GitHub's upload page lets you drag a whole folder. Just drag the `api` folder itself.

---

## Step 2: Deploy to Vercel

1. Go to **vercel.com** → click **Sign Up** → choose **Continue with GitHub**
2. Once signed in, click **Add New Project**
3. Find your `yaar-app` repo and click **Import**
4. Leave all settings as-is and click **Deploy**
5. Wait ~30 seconds — Vercel will give you a URL like `https://yaar-app-xyz.vercel.app`

---

## Step 3: Add your Anthropic API key

1. In Vercel, go to your project → **Settings** → **Environment Variables**
2. Click **Add New**
   - **Name:** `ANTHROPIC_API_KEY`
   - **Value:** your API key (get it from console.anthropic.com → API Keys)
3. Click **Save**
4. Go to **Deployments** tab → click the three dots on your latest deployment → **Redeploy**

---

## Step 4: Open Yaar!

Go to your Vercel URL (e.g. `https://yaar-app-xyz.vercel.app`) and start chatting 🎉

Your chat history saves in your browser — so Yaar remembers your conversations on that device.

---

## Troubleshooting

- **Still getting errors?** Make sure you redeployed after adding the API key
- **API key where?** → console.anthropic.com → left sidebar → API Keys → Create Key
- **GitHub upload confusing?** The `api` folder needs to be uploaded as a folder, not just the file inside it

