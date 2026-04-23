"use client";

/**
 * EmotionBadge — Floating badge in the top-right area showing
 * the detected emotion with SVG icon, label, and confidence %.
 * Animated in with fade + slide. No emojis.
 */

import React, { useState } from "react";
import { useEmotion } from "@/context/EmotionContext";
import { emotionConfig } from "@/lib/emotionConfig";
import EmotionIcon from "@/components/ui/EmotionIcon";
import EmotionScoreBar from "@/components/ui/EmotionScoreBar";
import { ChevronDown, ChevronUp } from "lucide-react";

export default React.memo(function EmotionBadge() {
  const { currentEmotion, emotionScores, confidence } = useEmotion();
  const [expanded, setExpanded] = useState(false);

  if (!currentEmotion) return null;

  const config = emotionConfig[currentEmotion];
  const confidencePct = Math.round(confidence * 100);

  return (
    <div className="emotion-badge-container">
      <button
        className="emotion-badge"
        onClick={() => setExpanded((prev) => !prev)}
        style={{
          borderColor: config.color,
          backgroundColor: config.badgeColor,
        }}
        aria-label={`Detected emotion: ${config.label} at ${confidencePct}% confidence`}
        id="emotion-badge-button"
      >
        <EmotionIcon
          emotion={currentEmotion}
          size={16}
          color={config.color}
        />
        <span className="emotion-badge-label" style={{ color: config.textColor }}>
          {config.label}
        </span>
        <span className="emotion-badge-dot" style={{ backgroundColor: config.color }} />
        <span className="emotion-badge-confidence" style={{ color: config.textColor }}>
          {confidencePct}%
        </span>
        {expanded ? (
          <ChevronUp size={14} color={config.textColor} />
        ) : (
          <ChevronDown size={14} color={config.textColor} />
        )}
      </button>

      {expanded && emotionScores && (
        <div className="emotion-badge-dropdown" style={{ borderColor: config.badgeColor }}>
          <EmotionScoreBar scores={emotionScores} />
        </div>
      )}
    </div>
  );
});
