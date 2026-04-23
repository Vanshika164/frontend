"use client";

/**
 * ChatUI — The actual chat thread UI using assistant-ui primitive components.
 * Built with ThreadPrimitive, ComposerPrimitive, MessagePrimitive.
 */

import React from "react";
import {
  ThreadPrimitive,
  ComposerPrimitive,
  MessagePrimitive,
  useMessage,
} from "@assistant-ui/react";
import { MarkdownTextPrimitive } from "@assistant-ui/react-markdown";
import { Send } from "lucide-react";
import { emotionConfig } from "@/lib/emotionConfig";
import EmotionIcon from "@/components/ui/EmotionIcon";
import type { EmotionType } from "@/types/emotion";

export default function ChatUI() {  return (
    <ThreadPrimitive.Root className="aui-thread-root">
      <ThreadPrimitive.Viewport className="aui-thread-viewport">
        <ThreadPrimitive.Empty>
          <div className="thread-welcome">
            <div className="welcome-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2Z" fill="url(#welcome-gradient)" opacity="0.15"/>
                <path d="M8 14C8 14 9.5 16 12 16C14.5 16 16 14 16 14" stroke="url(#welcome-gradient)" strokeWidth="1.5" strokeLinecap="round"/>
                <circle cx="9" cy="10" r="1.25" fill="url(#welcome-gradient)"/>
                <circle cx="15" cy="10" r="1.25" fill="url(#welcome-gradient)"/>
                <defs>
                  <linearGradient id="welcome-gradient" x1="2" y1="2" x2="22" y2="22">
                    <stop stopColor="#6366f1"/>
                    <stop offset="1" stopColor="#a855f7"/>
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <h2 className="welcome-title">Welcome to EmoChat</h2>
            <p className="welcome-message">
              I&apos;m an emotionally intelligent AI. Tell me how you&apos;re feeling,
              ask me anything, or just chat. I&apos;ll adapt my responses to match
              your emotional tone.
            </p>
            <div className="welcome-suggestions">
              <ThreadPrimitive.Suggestion prompt="I'm feeling great today!" className="suggestion-chip" method="append">
                I'm feeling great today!
              </ThreadPrimitive.Suggestion>
              <ThreadPrimitive.Suggestion prompt="I need someone to talk to..." className="suggestion-chip" method="append">
                I need someone to talk to...
              </ThreadPrimitive.Suggestion>
              <ThreadPrimitive.Suggestion prompt="I'm feeling really stressed" className="suggestion-chip" method="append">
                I'm feeling really stressed
              </ThreadPrimitive.Suggestion>
              <ThreadPrimitive.Suggestion prompt="Let's brainstorm some ideas" className="suggestion-chip" method="append">
                Let's brainstorm some ideas
              </ThreadPrimitive.Suggestion>
              <ThreadPrimitive.Suggestion prompt="Tell me a funny joke" className="suggestion-chip" method="append">
                Tell me a funny joke
              </ThreadPrimitive.Suggestion>
            </div>
          </div>
        </ThreadPrimitive.Empty>

        <ThreadPrimitive.Messages
          components={{
            UserMessage: UserMessage,
            AssistantMessage: AssistantMessage,
          }}
        />
      </ThreadPrimitive.Viewport>

      <div className="composer-wrapper">
        <ComposerPrimitive.Root className="aui-composer-root">
          <ComposerPrimitive.Input
            placeholder="Type your message..."
            className="aui-composer-input"
            id="chat-composer-input"
          />
          <ComposerPrimitive.Send className="aui-composer-send" id="chat-send-button">
            <Send size={18} />
          </ComposerPrimitive.Send>
        </ComposerPrimitive.Root>
      </div>
    </ThreadPrimitive.Root>
  );
}

/** User message component */
function UserMessage() {
  return (
    <MessagePrimitive.Root className="aui-user-message-root">
      <div className="aui-user-message-content">
        <MessagePrimitive.Content
          components={{
            Text: ({ text }) => <p>{text}</p>,
          }}
        />
      </div>
    </MessagePrimitive.Root>
  );
}

/** Markdown text wrapper — MarkdownTextPrimitive reads from context, not props */
function MarkdownText() {
  return <MarkdownTextPrimitive />;
}

/** Assistant message component with markdown rendering */
function AssistantMessage() {
  const customMetadata = useMessage((m) => m.metadata?.custom) as { emotion?: EmotionType; confidence?: number } | undefined;
  const isRunning = useMessage((m) => m.status?.type === "running");
  const hasNoContent = useMessage((m) => {
    if (!m.content || m.content.length === 0) return true;
    const textParts = m.content.filter(p => p.type === "text");
    return textParts.every(p => !p.text.trim());
  });
  
  const emotion = customMetadata?.emotion;
  const config = emotion ? emotionConfig[emotion] : null;

  return (
    <MessagePrimitive.Root className="aui-assistant-message-root">
      <div className="aui-assistant-message-content">
        {isRunning && hasNoContent && config ? (
          <div className="emotion-typing-indicator" style={{ color: config.color }}>
            {config.typingText} <span className="dots">...</span>
          </div>
        ) : (
          <MessagePrimitive.Content
            components={{
              Text: MarkdownText,
            }}
          />
        )}
        
        {emotion && config && !hasNoContent && (
          <div
            className="message-emotion-chip"
            style={{
              backgroundColor: config.badgeColor,
              borderColor: config.color,
              color: config.textColor,
            }}
          >
            <EmotionIcon emotion={emotion} size={12} color={config.color} />
            <span>{config.label}</span>
          </div>
        )}
      </div>
    </MessagePrimitive.Root>
  );
}
