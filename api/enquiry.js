/**
 * Vercel Serverless Function: /api/enquiry
 * Sends order collector submissions directly to Telegram if
 * TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID env vars are configured.
 */
module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    return res.status(501).json({ ok: false, configured: false });
  }

  const { name = '', phone = '', event_type = '', categories = '', message = '' } = req.body || {};
  const lines = [
    '📩 *New Digital Metrya Order / Enquiry*',
    '',
    name ? `👤 *Name:* ${name}` : null,
    phone ? `📞 *Phone:* ${phone}` : null,
    (event_type || categories) ? `🎉 *Event:* ${[event_type, categories].filter(Boolean).join(' / ')}` : null,
    message ? `\n📝 *Details:*\n${message}` : null,
  ].filter(Boolean);

  try {
    const tgRes = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: lines.join('\n'),
        parse_mode: 'Markdown',
      }),
    });
    const data = await tgRes.json();
    if (!tgRes.ok || !data.ok) {
      return res.status(502).json({ ok: false, error: data.description || 'Telegram API error' });
    }
    return res.status(200).json({ ok: true });
  } catch (err) {
    return res.status(500).json({ ok: false, error: err.message });
  }
};
