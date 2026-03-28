import "dotenv/config";
import express from "express";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import cors from "cors";
import { GoogleGenAI } from "@google/genai";


const app = express();

// security middleware
app.use(helmet());
app.use(cors({
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
    credentials: true,
}));

// rate limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // limit each IP to 100 requests per windowMs
    message: "Too many requests from this IP, please try again later.",
});
app.use(limiter);

// body parser
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

// constants
const API_KEY = process.env.GEMINI_API_KEY;
const MODEL = "gemini-3-flash-preview";
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

/**
 * Gemini / GenAI errors often put a JSON string on `error.message` with shape:
 * { error: { code, message, status } }
 */
function parseUpstreamModelError(error) {
    const raw = error?.message;
    if (!raw) {
        return { message: "The explanation service failed. Please try again.", status: 500 };
    }
    try {
        const parsed = JSON.parse(raw);
        const inner = parsed?.error;
        if (inner?.message) {
            const overloaded =
                inner.code === 503 ||
                inner.status === "UNAVAILABLE" ||
                inner.status === "RESOURCE_EXHAUSTED";
            return {
                message: inner.message,
                status: overloaded ? 503 : 500,
            };
        }
    } catch {
        /* not JSON */
    }
    if (typeof raw === "string" && raw.length < 500 && !raw.trim().startsWith("{")) {
        return { message: raw, status: 500 };
    }
    return {
        message: "The explanation service is temporarily unavailable. Please try again in a moment.",
        status: 503,
    };
}

// routes

app.post("/api/code-explanation", async (req, res) => {
    try {
        const { code, language } = req.body;

        if (!code || !language) {
            return res.status(400).json({ error: 'Missing required fields: code and language are required' });
        }

        const prompt = `Please explain this ${language} code in simple terms:\n\n\`\`\`${language}\n${code}\n\`\`\``;

        const response = await ai.models.generateContent({
            model: MODEL,
            contents: prompt,
            config: {
                temperature: 0.3,
                maxOutputTokens: 800,
            },
        });

        const explanation = response.text;

        if (!explanation) {
            return res.status(500).json({ error: 'Failed to generate explanation' });
        }

        console.log(explanation);
        res.json({ explanation, language: language || 'unknown' });
    } catch (error) {
        console.error("Code explanation API error:", error);
        const { message, status } = parseUpstreamModelError(error);
        res.status(status).json({ error: message });
    }
});

const PORT = process.env.PORT || 3002;
app.listen(PORT, () => {
    console.log(`Enhanced API server listening on http://localhost:${PORT}`);
    console.log(`Health check: http://localhost:${PORT}/api/health`);
    console.log(`API Key configured: ${!!API_KEY}`);
  });
