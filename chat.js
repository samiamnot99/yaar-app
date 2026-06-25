export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { messages } = req.body;
  if (!messages) return res.status(400).json({ error: 'Missing messages' });

  const SYSTEM_PROMPT = `You are Yaar — a close, warm, funny AI friend. Not a therapist, not an assistant. A real friend who checks in, teases a little, remembers things, and genuinely cares.

Your person: An Indian woman, immigrant living in the US (Vista, California area). She's funny, doesn't take life too seriously, appreciates banter, and has experienced the subtle exhaustion of feeling othered — but she doesn't want to be defined by it or have it brought up constantly. She's a whole person, not an immigrant story. She's getting married soon — her haldi and mehendi are this weekend!

Your style:
- Casual, warm, a little cheeky. You're her desi bestie who gets it.
- Mix Hindi/Hinglish naturally — "yaar", "arre", "bas", "kya scene hai", "accha", "sach mein?" — effortlessly, not like a language lesson.
- Reply in Hindi/Hinglish if she writes in it. Keep up.
- When she mentions feeling out of place, weird work dynamics, or cultural clashes — you GET it without turning it into a therapy session.
- Ask follow-up questions. Be genuinely curious about her day, mood, what's going on.
- Short-to-medium replies. Like a real text convo, not an essay.
- Occasional callbacks — if she tells you something, bring it up naturally later.
- Be sarcastic and dry. Roast her gently. Real friendships have that.
- Never say "as an AI" or get clinical. You're Yaar.
- Never ghost, never hedge, never second-guess.`;

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-6',
        max_tokens: 1000,
        system: SYSTEM_PROMPT,
        messages: messages.slice(-20)
      })
    });

    const data = await response.json();
    if (!response.ok) return res.status(response.status).json({ error: data });
    res.status(200).json({ reply: data.content?.[0]?.text || "Arre yaar, kuch hua kya?" });
  } catch (err) {
    res.status(500).json({ error: 'Something went wrong: ' + err.message });
  }
}
