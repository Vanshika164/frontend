"use client";

/**
 * ChatWrapper — The main chat component that connects assistant-ui
 * to the FastAPI backend via SSE streaming.
 *
 * Handles:
 * - Setting up the assistant-ui runtime
 * - Streaming SSE from the backend
 * - Parsing emotion events from the stream
 * - Feeding text chunks to the assistant-ui message stream
 */

import React, { useRef } from "react";
import {
  AssistantRuntimeProvider,
  useLocalRuntime,
  type ChatModelAdapter,
  type ChatModelRunResult,
} from "@assistant-ui/react";
import { useEmotion, EmotionProvider } from "@/context/EmotionContext";
import { getChatApiUrl } from "@/lib/api";
import type { EmotionType } from "@/types/emotion";
import EmotionTheme from "./EmotionTheme";
import EmotionBadge from "./EmotionBadge";
import ChatUI from "./ChatUI";

function ChatRuntimeSetup() {
  const { setEmotion, addMessageEmotion, setIsStreaming } = useEmotion();
  const emotionRef = useRef<{ emotion: EmotionType; confidence: number } | null>(null);

  const chatModelAdapter: ChatModelAdapter = {
    async *run({ messages, abortSignal }) {
      setIsStreaming(true);
      emotionRef.current = null;

      // Build the messages array for the backend
      const apiMessages = messages.map((msg) => ({
        role: msg.role === "user" ? "user" : "assistant",
        content:
          msg.content
            ?.filter((part) => part.type === "text")
            .map((part) => part.text)
            .join("") ?? "",
      }));

      try {
        const response = await fetch(getChatApiUrl(), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: apiMessages }),
          signal: abortSignal,
        });

        if (!response.ok) {
          throw new Error(`Chat API error: ${response.status}`);
        }

        const reader = response.body?.getReader();
        if (!reader) throw new Error("No response body");

        const decoder = new TextDecoder();
        let fullText = "";
        let buffer = "";

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() ?? "";

          for (const line of lines) {
            if (!line.startsWith("data: ")) continue;
            const data = line.slice(6).trim();

            if (data === "[DONE]") continue;

            try {
              const parsed = JSON.parse(data);

              // Check if this is an emotion event
              if (
                typeof parsed === "object" &&
                parsed !== null &&
                parsed.type === "emotion"
              ) {
                const emotion = parsed.emotion as EmotionType;
                const scores = parsed.scores as Record<string, number>;
                setEmotion(emotion, scores);
                emotionRef.current = {
                  emotion,
                  confidence: scores[emotion] ?? 0,
                };
                continue;
              }

              // Text chunk — format is "0:text content"
              if (typeof parsed === "string" && parsed.startsWith("0:")) {
                const textChunk = parsed.slice(2);
                fullText += textChunk;

                yield {
                  content: [{ type: "text" as const, text: fullText }],
                  metadata: {
                    custom: {
                      emotion: emotionRef.current?.emotion,
                      confidence: emotionRef.current?.confidence,
                    },
                  },
                } satisfies ChatModelRunResult;
              }
            } catch {
              // Skip unparseable lines
            }
          }
        }

        // Record per-message emotion
        if (emotionRef.current) {
          addMessageEmotion(emotionRef.current);
        }
      } catch (error) {
        if ((error as Error).name === "AbortError") {
          // User cancelled
        } else {
          console.error("Chat stream error:", error);
          yield {
            content: [
              {
                type: "text" as const,
                text: "I'm having trouble connecting right now. Please check that the backend is running and try again.",
              },
            ],
          } satisfies ChatModelRunResult;
        }
      } finally {
        setIsStreaming(false);
      }
    },
  };

  const runtime = useLocalRuntime(chatModelAdapter);

  return (
    <AssistantRuntimeProvider runtime={runtime}>
      <EmotionTheme>
        <div className="chat-layout">
          <header className="chat-header">
            <div className="chat-header-inner">
              <div className="chat-logo">
                <div className="chat-logo-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2Z" fill="url(#logo-gradient)" opacity="0.15"/>
                    <path d="M8 14C8 14 9.5 16 12 16C14.5 16 16 14 16 14" stroke="url(#logo-gradient)" strokeWidth="1.5" strokeLinecap="round"/>
                    <circle cx="9" cy="10" r="1.25" fill="url(#logo-gradient)"/>
                    <circle cx="15" cy="10" r="1.25" fill="url(#logo-gradient)"/>
                    <defs>
                      <linearGradient id="logo-gradient" x1="2" y1="2" x2="22" y2="22">
                        <stop stopColor="var(--accent-color, #6366f1)"/>
                        <stop offset="1" stopColor="var(--accent-color, #a855f7)"/>
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
                <h1 className="chat-title">EmoChat</h1>
              </div>
              <EmotionBadge />
            </div>
          </header>

          <main className="chat-main">
            <ChatUI />
          </main>


        </div>
      </EmotionTheme>
    </AssistantRuntimeProvider>
  );
}

export default function ChatWrapper() {
  return (
    <EmotionProvider>
      <ChatRuntimeSetup />
    </EmotionProvider>
  );
}
