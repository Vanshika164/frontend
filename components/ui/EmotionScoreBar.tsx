"use client";

/**
 * EmotionScoreBar — Horizontal bar chart showing all 7 emotion scores.
 */

import React, { useMemo } from "react";
import { EMOTION_ORDER, emotionConfig } from "@/lib/emotionConfig";
import EmotionIcon from "./EmotionIcon";
import type { EmotionType } from "@/types/emotion";

interface EmotionScoreBarProps {
  scores: Record<string, number>;
  compact?: boolean;
}

export default React.memo(function EmotionScoreBar({
  scores,
  compact = false,
}: EmotionScoreBarProps) {
  const sortedEmotions = useMemo(
    () =>
      [...EMOTION_ORDER].sort(
        (a, b) => (scores[b] ?? 0) - (scores[a] ?? 0)
      ),
    [scores]
  );

  const displayEmotions = compact ? sortedEmotions.slice(0, 3) : sortedEmotions;

  return (
    <div className="emotion-score-bar">
      {displayEmotions.map((emotion) => {
        const config = emotionConfig[emotion as EmotionType];
        const score = scores[emotion] ?? 0;
        const percentage = Math.round(score * 100);

        return (
          <div key={emotion} className="score-row">
            <div className="score-label">
              <EmotionIcon
                emotion={emotion as EmotionType}
                size={14}
                color={config.color}
              />
              <span style={{ color: config.textColor }}>{config.label}</span>
            </div>
            <div className="score-track">
              <div
                className="score-fill"
                style={{
                  width: `${percentage}%`,
                  background: config.gradient,
                }}
              />
            </div>
            <span className="score-value" style={{ color: config.textColor }}>
              {percentage}%
            </span>
          </div>
        );
      })}
    </div>
  );
});
