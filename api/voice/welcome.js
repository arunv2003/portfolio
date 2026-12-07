const MODEL_CANDIDATES = [
  "gemini-2.5-flash-preview-tts",
  "gemini-2.5-flash-tts"
];

const VOICE_NAME = "Kore";
const CACHE_MAX_ENTRIES = 50;
const RATE_LIMIT_WINDOW_MS = 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 10;

// In-memory cache & rate-limit store (persists across warm Vercel invocations)
const audioCache = new Map();
const rateLimitStore = new Map();

function sanitizeVisitorName(rawName) {
  if (typeof rawName !== "string") return "";
  return rawName
    .replace(/[^a-zA-Z\s'-]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 40);
}

function buildGreetingText(cleanName) {
  const salutation = cleanName ? `Hello ${cleanName}!` : "Hello sir!";
  return (
    `${salutation} Welcome to Arun Kumar Verma's Portfolio. ` +
    "How are you today? Thank you for visiting my portfolio. " +
    "I hope you enjoy exploring my projects and work. Have a wonderful day!"
  );
}

function getClientIp(req) {
  const forwarded = req.headers["x-forwarded-for"];
  if (typeof forwarded === "string" && forwarded.length > 0) {
    return forwarded.split(",")[0].trim();
  }
  return req.socket?.remoteAddress || "unknown";
}

function isRateLimited(ip) {
  const now = Date.now();
  const timestamps = (rateLimitStore.get(ip) || []).filter(
    ts => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    rateLimitStore.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateLimitStore.set(ip, timestamps);
  return false;
}

function parseSampleRate(mimeType) {
  if (typeof mimeType !== "string") return 24000;
  const match = mimeType.match(/rate=(\d+)/i);
  return match ? parseInt(match[1], 10) : 24000;
}

function pcmToWav(pcmBuffer, sampleRate = 24000, numChannels = 1, bitsPerSample = 16) {
  const byteRate = (sampleRate * numChannels * bitsPerSample) / 8;
  const blockAlign = (numChannels * bitsPerSample) / 8;
  const dataSize = pcmBuffer.length;
  const header = Buffer.alloc(44);

  header.write("RIFF", 0);
  header.writeUInt32LE(36 + dataSize, 4);
  header.write("WAVE", 8);
  header.write("fmt ", 12);
  header.writeUInt32LE(16, 16); // Subchunk1Size (16 for PCM)
  header.writeUInt16LE(1, 20); // AudioFormat (1 = PCM)
  header.writeUInt16LE(numChannels, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(byteRate, 28);
  header.writeUInt16LE(blockAlign, 32);
  header.writeUInt16LE(bitsPerSample, 34);
  header.write("data", 36);
  header.writeUInt32LE(dataSize, 40);

  return Buffer.concat([header, pcmBuffer]);
}

function setCachedAudio(key, entry) {
  if (audioCache.has(key)) {
    audioCache.delete(key);
  } else if (audioCache.size >= CACHE_MAX_ENTRIES) {
    const oldestKey = audioCache.keys().next().value;
    audioCache.delete(oldestKey);
  }
  audioCache.set(key, entry);
}

async function callGeminiTts(apiKey, greetingText) {
  const prompt =
    "Say in a warm, welcoming, professional Indian English accent: " +
    greetingText;

  const payload = {
    contents: [
      {
        parts: [{ text: prompt }]
      }
    ],
    generationConfig: {
      responseModalities: ["AUDIO"],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: {
            voiceName: VOICE_NAME
          }
        }
      }
    }
  };

  let lastError = null;

  for (const model of MODEL_CANDIDATES) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey
      },
      body: JSON.stringify(payload)
    });

    if (response.status === 404) {
      lastError = new Error(`Model ${model} unavailable`);
      continue;
    }

    if (!response.ok) {
      const errText = await response.text().catch(() => "");
      throw new Error(`Gemini TTS error (${response.status}): ${errText.slice(0, 200)}`);
    }

    const data = await response.json();
    const parts = data?.candidates?.[0]?.content?.parts || [];
    const audioPart = parts.find(p => p.inlineData?.data);

    if (!audioPart) {
      throw new Error("Gemini TTS response did not contain audio data");
    }

    const rawBytes = Buffer.from(audioPart.inlineData.data, "base64");
    const mimeType = audioPart.inlineData.mimeType || "audio/L16;codec=pcm;rate=24000";

    if (mimeType.toLowerCase().includes("wav") || rawBytes.slice(0, 4).toString("ascii") === "RIFF") {
      return { buffer: rawBytes, contentType: "audio/wav" };
    }

    if (mimeType.toLowerCase().includes("pcm") || mimeType.toLowerCase().includes("l16")) {
      const sampleRate = parseSampleRate(mimeType);
      return { buffer: pcmToWav(rawBytes, sampleRate), contentType: "audio/wav" };
    }

    return { buffer: rawBytes, contentType: mimeType };
  }

  throw lastError || new Error("No Gemini TTS model available");
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const clientIp = getClientIp(req);
  if (isRateLimited(clientIp)) {
    res.setHeader("Retry-After", "60");
    return res.status(429).json({
      error: "Too many voice requests. Please try again in a minute."
    });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({
      error: "Voice assistant is not configured yet."
    });
  }

  try {
    const body =
      typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {};
    const cleanName = sanitizeVisitorName(body.name);
    const cacheKey = cleanName.toLowerCase() || "__default__";

    if (audioCache.has(cacheKey)) {
      const cached = audioCache.get(cacheKey);
      res.setHeader("Content-Type", cached.contentType);
      res.setHeader("Cache-Control", "public, max-age=86400, s-maxage=86400");
      res.setHeader("X-Voice-Cache", "HIT");
      return res.status(200).send(cached.buffer);
    }

    const greetingText = buildGreetingText(cleanName);
    const audioResult = await callGeminiTts(apiKey, greetingText);

    setCachedAudio(cacheKey, audioResult);

    res.setHeader("Content-Type", audioResult.contentType);
    res.setHeader("Cache-Control", "public, max-age=86400, s-maxage=86400");
    res.setHeader("X-Voice-Cache", "MISS");
    return res.status(200).send(audioResult.buffer);
  } catch (err) {
    console.error("Voice welcome API error:", err.message);
    return res.status(500).json({
      error: "Unable to generate welcome voice right now."
    });
  }
};
