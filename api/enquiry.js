// Vercel serverless function: emails enquiries via Resend.
// Protections: origin check, honeypot, time trap, rate limit, validation, length caps, HTML escaping.
const hits = new Map(); // best-effort per-instance limit (use Upstash/Vercel KV for strict limits)
const LIMIT = 5, WINDOW = 60 * 60 * 1000;
const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const clip = (s, n) => String(s ?? "").trim().slice(0, n);

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed." });

  const { RESEND_API_KEY, ENQUIRY_TO_EMAIL, ENQUIRY_FROM_EMAIL, ALLOWED_ORIGIN } = process.env;
  if (!RESEND_API_KEY || !ENQUIRY_TO_EMAIL || !ENQUIRY_FROM_EMAIL) {
    return res.status(503).json({ error: "The enquiry service is not configured yet." });
  }
  if (ALLOWED_ORIGIN && req.headers.origin && req.headers.origin !== ALLOWED_ORIGIN) {
    return res.status(403).json({ error: "Request not allowed." });
  }

  const ip = (req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "unknown";
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW);
  if (recent.length >= LIMIT) return res.status(429).json({ error: "Too many enquiries. Please try again later." });

  let b;
  try { b = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {}; }
  catch { return res.status(400).json({ error: "Invalid request." }); }

  if (b.website) return res.status(200).json({ ok: true }); // honeypot: silently drop bots
  if (!b.startedAt || now - Number(b.startedAt) < 3000) return res.status(400).json({ error: "Please try again." });

  const d = {
    name: clip(b.name, 80), email: clip(b.email, 120), business: clip(b.business, 120),
    websiteType: clip(b.websiteType, 80), budget: clip(b.budget, 40),
    requirements: clip(b.requirements, 2000), method: clip(b.method, 20), phone: clip(b.phone, 20),
  };
  if (d.name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email) || d.requirements.length < 20 || !d.websiteType || !d.budget) {
    return res.status(400).json({ error: "Please check the form and try again." });
  }

  hits.set(ip, [...recent, now]);
  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: ENQUIRY_FROM_EMAIL, to: [ENQUIRY_TO_EMAIL], reply_to: d.email,
        subject: `New enquiry: ${d.websiteType} from ${d.name.replace(/[\r\n]/g, " ")}`,
        html: `<h2>New website enquiry</h2>
          <p><b>Name:</b> ${esc(d.name)}<br><b>Email:</b> ${esc(d.email)}<br><b>Business:</b> ${esc(d.business) || "-"}<br>
          <b>Type:</b> ${esc(d.websiteType)}<br><b>Budget:</b> ${esc(d.budget)}<br>
          <b>Contact via:</b> ${esc(d.method)} ${esc(d.phone)}</p>
          <p style="white-space:pre-wrap">${esc(d.requirements)}</p>`,
      }),
    });
    if (!r.ok) throw new Error(`Resend ${r.status}`);
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error("Enquiry send failed:", err.message);
    return res.status(502).json({ error: "We couldn't send your enquiry right now." });
  }
}
