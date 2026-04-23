"use client";

/**
 * EmotionContext — React context for sharing detected emotion state
 * across the entire application.
 */

import React, { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import type { EmotionType, MessageEmotion } from "@/types/emotion";

interface EmotionContextValue {
  /** The currently detected emotion */
  currentEmotion: EmotionType | null;
  /** All emotion scores from the latest detection */
  emotionScores: Record<string, number> | null;
  /** Confidence of the dominant emotion (0-1) */
  confidence: number;
  /** Whether the assistant is currently streaming */
  isStreaming: boolean;
  /** Per-message emotion history (indexed by message order) */
  messageEmotions: MessageEmotion[];
  /** Update the current emotion */
  setEmotion: (emotion: EmotionType, scores: Record<string, number>) => void;
  /** Set streaming state */
  setIsStreaming: (streaming: boolean) => void;
  /** Add an emotion record for a message */
  addMessageEmotion: (emotion: MessageEmotion) => void;
  /** Reset all emotion state */
  reset: () => void;
}

const EmotionContext = createContext<EmotionContextValue | null>(null);

export function EmotionProvider({ children }: { children: ReactNode }) {
  const [currentEmotion, setCurrentEmotion] = useState<EmotionType | null>(null);
  const [emotionScores, setEmotionScores] = useState<Record<string, number> | null>(null);
  const [confidence, setConfidence] = useState<number>(0);
  const [isStreaming, setIsStreaming] = useState<boolean>(false);
  const [messageEmotions, setMessageEmotions] = useState<MessageEmotion[]>([]);

  const setEmotion = useCallback((emotion: EmotionType, scores: Record<string, number>) => {
    setCurrentEmotion(emotion);
    setEmotionScores(scores);
    setConfidence(scores[emotion] ?? 0);
  }, []);

  const addMessageEmotion = useCallback((emotion: MessageEmotion) => {
    setMessageEmotions((prev) => [...prev, emotion]);
  }, []);

  const reset = useCallback(() => {
    setCurrentEmotion(null);
    setEmotionScores(null);
    setConfidence(0);
    setMessageEmotions([]);
  }, []);

  return (
    <EmotionContext.Provider
      value={{
        currentEmotion,
        emotionScores,
        confidence,
        isStreaming,
        messageEmotions,
        setEmotion,
        setIsStreaming,
        addMessageEmotion,
        reset,
      }}
    >
      {children}
    </EmotionContext.Provider>
  );
}

export function useEmotion(): EmotionContextValue {
  const context = useContext(EmotionContext);
  if (!context) {
    throw new Error("useEmotion must be used within an EmotionProvider");
  }
  return context;
}
