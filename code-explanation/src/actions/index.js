"use server";

/**
 * Reads API error JSON and nested Gemini-style payloads in `details`.
 */
async function errorMessageFromResponse(response) {
    let fallback = `Request failed (${response.status})`;
    try {
        const body = await response.json();
        if (body.details) {
            const raw = body.details;
            if (typeof raw === "string") {
                try {
                    const nested = JSON.parse(raw);
                    const msg = nested?.error?.message ?? nested?.message;
                    if (msg) return msg;
                } catch {
                    if (raw.length < 500) return raw;
                }
            }
        }
        if (typeof body.error === "string") {
            return body.error === "Internal server error" ? fallback : body.error;
        }
        if (typeof body.message === "string") return body.message;
    } catch {
        /* ignore */
    }
    return fallback;
}

export const explainCode = async (prevState, formData) => {
    const code = formData.get("code");
    const language = formData.get("language");

    try {
        const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/code-explanation`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ code, language }),
        });
        if (!response.ok) {
            return {
                success: false,
                error: await errorMessageFromResponse(response),
            };
        }

        const data = await response.json();
        return {
            success: true,
            data,
        };
    } catch (error) {
        console.error(error);
        return {
            success: false,
            error: `Failed to explain code: ${error?.message}`,
        };
    }
};