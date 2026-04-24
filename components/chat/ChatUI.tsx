"use client";

import React from "react";
import {
  ThreadPrimitive,
  ComposerPrimitive,
  MessagePrimitive,
  useMessage,
  useThread,
  useThreadRuntime,
} from "@assistant-ui/react";
import { MarkdownTextPrimitive } from "@assistant-ui/react-markdown";
import { ArrowLeft, Send } from "lucide-react";
import { emotionConfig } from "@/lib/emotionConfig";
import { useEmotion } from "@/context/EmotionContext";
import { cn } from "@/lib/utils";
import EmotionIcon from "@/components/ui/EmotionIcon";
import { buttonVariants } from "@/components/ui/button";
import { WelcomeLanding } from "./WelcomeLanding";
import type { EmotionType } from "@/types/emotion";

function ThreadChrome({ children }: { children: React.ReactNode }) {
  const phase = useThread((s) => s.messages.length > 0) ? "chat" : "welcome";
  return (
    <div className="thread-chrome" data-phase={phase}>
      <div className="thread-chrome__mesh" aria-hidden />
      <div className="thread-chrome__glow" aria-hidden />
      <div className="thread-chrome__blobs" aria-hidden>
        <span className="thread-chrome__blob thread-chrome__blob--a" />
        <span className="thread-chrome__blob thread-chrome__blob--b" />
        <span className="thread-chrome__blob thread-chrome__blob--c" />
      </div>
      <span className="thread-ambient" aria-hidden />
      {children}
    </div>
  );
}

function ChatComposer() {
  const hasMessages = useThread((s) => s.messages.length > 0);
  const threadRuntime = useThreadRuntime();
  const { reset: resetEmotion } = useEmotion();

  const backToHome = () => {
    threadRuntime.cancelRun();
    threadRuntime.reset();
    resetEmotion();
  };

  return (
    <div className="composer-wrapper">
      <span className="composer-orb" aria-hidden />
      <div className="composer-inner">
        <ComposerPrimitive.Root className="aui-composer-root">
          {hasMessages && (
            <button
              type="button"
              className="composer-back"
              onClick={backToHome}
              aria-label="back to home"
            >
              <ArrowLeft size={20} strokeWidth={1.75} aria-hidden />
            </button>
          )}
          <ComposerPrimitive.Input
            placeholder="message — shift+enter for newline"
            className="aui-composer-input"
            id="chat-composer-input"
          />
          <ComposerPrimitive.Send
            className={cn(
              buttonVariants({ variant: "default", size: "icon" }),
              "aui-composer-send shadow-md"
            )}
            id="chat-send-button"
            aria-label="send message"
          >
            <Send size={18} />
          </ComposerPrimitive.Send>
        </ComposerPrimitive.Root>
      </div>
    </div>
  );
}

export default function ChatUI() {
  return (
    <ThreadPrimitive.Root className="aui-thread-root">
      <ThreadChrome>
        <ThreadPrimitive.Viewport className="aui-thread-viewport">
          <ThreadPrimitive.Empty>
            <div className="thread-welcome">
              <WelcomeLanding />
            </div>
          </ThreadPrimitive.Empty>

          <ThreadPrimitive.Messages
            components={{
              UserMessage: UserMessage,
              AssistantMessage: AssistantMessage,
            }}
          />
        </ThreadPrimitive.Viewport>

        <ChatComposer />
      </ThreadChrome>
    </ThreadPrimitive.Root>
  );
}

function UserMessage() {
  return (
    <MessagePrimitive.Root className="aui-user-message-root">
      <div className="message-row message-row--user">
        <span className="message-role">you</span>
        <div className="aui-user-message-content">
          <MessagePrimitive.Content
            components={{
              Text: ({ text }) => <p>{text}</p>,
            }}
          />
        </div>
      </div>
    </MessagePrimitive.Root>
  );
}

function MarkdownText() {
  return <MarkdownTextPrimitive />;
}

function AssistantMessage() {
  const customMetadata = useMessage((m) => m.metadata?.custom) as
    | { emotion?: EmotionType; confidence?: number }
    | undefined;
  const isRunning = useMessage((m) => m.status?.type === "running");
  const hasNoContent = useMessage((m) => {
    if (!m.content || m.content.length === 0) return true;
    const textParts = m.content.filter((p) => p.type === "text");
    return textParts.every((p) => !p.text.trim());
  });

  const emotion = customMetadata?.emotion;
  const config = emotion ? emotionConfig[emotion] : null;
  const showEmotionAccent = Boolean(emotion && config && !hasNoContent);

  return (
    <MessagePrimitive.Root className="aui-assistant-message-root">
      <div className="message-row message-row--assistant">
        <span className="message-role">emo</span>
        <div
          className={cn("aui-assistant-message-content", showEmotionAccent && "is-emotion-tagged")}
          style={
            showEmotionAccent && config
              ? ({ "--msg-accent": config.color } as React.CSSProperties)
              : undefined
          }
        >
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
      </div>
    </MessagePrimitive.Root>
  );
}
