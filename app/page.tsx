"use client";

import dynamic from "next/dynamic";

// Dynamically import ChatWrapper with no SSR (uses browser-only APIs)
const ChatWrapper = dynamic(
  () => import("@/components/chat/ChatWrapper"),
  {
    ssr: false,
    loading: () => (
      <div className="chat-loading">
        <div className="chat-loading-inner">
          <div className="chat-loading-spinner" />
          <p className="chat-loading-text">Loading EmoChat...</p>
        </div>
        <style>{`
          .chat-loading {
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            background: #0a0a0f;
          }
          .chat-loading-inner {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 1rem;
          }
          .chat-loading-spinner {
            width: 32px;
            height: 32px;
            border: 3px solid rgba(99, 102, 241, 0.2);
            border-top-color: #6366f1;
            border-radius: 50%;
            animation: spin 0.8s linear infinite;
          }
          .chat-loading-text {
            color: #6b6b80;
            font-size: 0.875rem;
          }
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    ),
  }
);

export default function HomePage() {
  return <ChatWrapper />;
}
