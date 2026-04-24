/**
 * Emotion configuration map.
 * Maps each emotion to its color palette, label, and SVG icon path data.
 * Uses Lucide-compatible icon concepts — NO emojis anywhere.
 */

import type { EmotionType } from "@/types/emotion";

export interface EmotionConfig {
  label: string;
  color: string;         // Primary accent color
  gradientEnd: string;  // second stop for svgs and gradients
  bgColor: string;       // Light background tint
  badgeColor: string;    // Badge background
  textColor: string;     // Text on badge
  gradient: string;      // CSS gradient for theme accent
  typingText: string;    // Custom typing indicator text
  iconName: string;      // Lucide icon name reference
}

export const emotionConfig: Record<EmotionType, EmotionConfig> = {
  joy: {
    label: "Joy",
    color: "#f59e0b",
    gradientEnd: "#fbbf24",
    bgColor: "rgba(245, 158, 11, 0.08)",
    badgeColor: "rgba(245, 158, 11, 0.15)",
    textColor: "#d97706",
    gradient: "linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%)",
    typingText: "Sharing something exciting...",
    iconName: "sun",
  },
  sadness: {
    label: "Sadness",
    color: "#6366f1",
    gradientEnd: "#818cf8",
    bgColor: "rgba(99, 102, 241, 0.08)",
    badgeColor: "rgba(99, 102, 241, 0.15)",
    textColor: "#4f46e5",
    gradient: "linear-gradient(135deg, #6366f1 0%, #818cf8 100%)",
    typingText: "Thinking carefully...",
    iconName: "cloud-rain",
  },
  anger: {
    label: "Anger",
    color: "#f43f5e",
    gradientEnd: "#fb7185",
    bgColor: "rgba(244, 63, 94, 0.08)",
    badgeColor: "rgba(244, 63, 94, 0.15)",
    textColor: "#e11d48",
    gradient: "linear-gradient(135deg, #f43f5e 0%, #fb7185 100%)",
    typingText: "Taking a moment to respond thoughtfully...",
    iconName: "flame",
  },
  fear: {
    label: "Fear",
    color: "#a855f7",
    gradientEnd: "#c084fc",
    bgColor: "rgba(168, 85, 247, 0.08)",
    badgeColor: "rgba(168, 85, 247, 0.15)",
    textColor: "#9333ea",
    gradient: "linear-gradient(135deg, #a855f7 0%, #c084fc 100%)",
    typingText: "Finding the right words...",
    iconName: "shield",
  },
  surprise: {
    label: "Surprise",
    color: "#06b6d4",
    gradientEnd: "#22d3ee",
    bgColor: "rgba(6, 182, 212, 0.08)",
    badgeColor: "rgba(6, 182, 212, 0.15)",
    textColor: "#0891b2",
    gradient: "linear-gradient(135deg, #06b6d4 0%, #22d3ee 100%)",
    typingText: "Oh, interesting...",
    iconName: "zap",
  },
  disgust: {
    label: "Disgust",
    color: "#84cc16",
    gradientEnd: "#a3e635",
    bgColor: "rgba(132, 204, 22, 0.08)",
    badgeColor: "rgba(132, 204, 22, 0.15)",
    textColor: "#65a30d",
    gradient: "linear-gradient(135deg, #84cc16 0%, #a3e635 100%)",
    typingText: "Understanding your perspective...",
    iconName: "leaf",
  },
  neutral: {
    label: "Neutral",
    color: "#64748b",
    gradientEnd: "#94a3b8",
    bgColor: "rgba(100, 116, 139, 0.08)",
    badgeColor: "rgba(100, 116, 139, 0.15)",
    textColor: "#475569",
    gradient: "linear-gradient(135deg, #64748b 0%, #94a3b8 100%)",
    typingText: "Thinking...",
    iconName: "message-circle",
  },
};

export const EMOTION_ORDER: EmotionType[] = [
  "joy",
  "sadness",
  "anger",
  "fear",
  "surprise",
  "disgust",
  "neutral",
];
