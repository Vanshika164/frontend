/**
 * Typed API client for backend calls.
 */

import type { EmotionData } from "@/types/emotion";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

/**
 * Analyze text for emotion using the standalone /api/analyze endpoint.
 */
export async function analyzeEmotion(text: string): Promise<EmotionData> {
  const response = await fetch(`${API_URL}/api/analyze`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  });

  if (!response.ok) {
    throw new Error(`Emotion analysis failed: ${response.status} ${response.statusText}`);
  }

  return response.json();
}

/**
 * Get the chat API URL.
 */
export function getChatApiUrl(): string {
  return `${API_URL}/api/chat`;
}

/**
 * Health check for the backend.
 */
export async function checkBackendHealth(): Promise<boolean> {
  try {
    const response = await fetch(`${API_URL}/health`, { method: "GET" });
    return response.ok;
  } catch {
    return false;
  }
}
