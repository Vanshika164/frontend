"use client";

/**
 * EmotionTheme — Wrapper component that applies emotion-based CSS class
 * to the chat container for dynamic theming.
 */

import React, { useMemo } from "react";
import { useEmotion } from "@/context/EmotionContext";
import { emotionConfig } from "@/lib/emotionConfig";

interface EmotionThemeProps {
  children: React.ReactNode;
}

export default function EmotionTheme({ children }: EmotionThemeProps) {
  const { currentEmotion } = useEmotion();

  const themeClass = currentEmotion ? `emotion-${currentEmotion}` : "emotion-neutral";
  const config = currentEmotion ? emotionConfig[currentEmotion] : emotionConfig.neutral;

  const themeStyles = useMemo(
    () =>
      ({
        "--accent-color": config.color,
        "--accent-color-end": config.gradientEnd,
        "--accent-bg": config.bgColor,
        "--badge-color": config.badgeColor,
        "--accent-gradient": config.gradient,
        "--accent-text": config.textColor,
      } as React.CSSProperties),
    [config]
  );

  return (
    <div
      className={`emotion-theme-wrapper ${themeClass}`}
      style={themeStyles}
    >
      {children}
    </div>
  );
}
