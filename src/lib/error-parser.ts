export interface ParsedError {
  message: string;
  code?: string;
  status?: string;
  isRateLimit: boolean;
}

export function parseAiError(error: any): ParsedError {
  const rawMessage = typeof error === 'string' ? error : error?.message || 'An unknown error occurred';

  try {
    // Attempt to parse Gemini's raw JSON error string
    // Format: {"error":{"code":"429","message":"...","status":"RESOURCE_EXHAUSTED"}}
    const json = JSON.parse(rawMessage);
    
    if (json.error) {
      const code = json.error.code;
      const status = json.error.status;
      const originalMessage = json.error.message;

      if (code === '429' || status === 'RESOURCE_EXHAUSTED') {
        return {
          message: "AI Quota Exceeded. The free-tier agent is currently resting. Please wait a moment or upgrade for unlimited production.",
          code,
          status,
          isRateLimit: true
        };
      }

      return {
        message: originalMessage || 'The AI Agent encountered an issue.',
        code,
        status,
        isRateLimit: false
      };
    }
  } catch (e) {
    // If not JSON, handle as regular string
    if (rawMessage.includes('quota') || rawMessage.includes('429') || rawMessage.includes('LIMIT_EXCEEDED')) {
      return {
        message: "AI Quota Exceeded. Please try again in 1 minute.",
        isRateLimit: true
      };
    }
  }

  return {
    message: rawMessage,
    isRateLimit: false
  };
}
