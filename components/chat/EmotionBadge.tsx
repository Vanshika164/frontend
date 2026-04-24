"use client";

import React from "react";
import * as Popover from "@radix-ui/react-popover";
import { useEmotion } from "@/context/EmotionContext";
import { emotionConfig } from "@/lib/emotionConfig";
import EmotionIcon from "@/components/ui/EmotionIcon";
import EmotionScoreBar from "@/components/ui/EmotionScoreBar";
import { ChevronDown } from "lucide-react";

export default React.memo(function EmotionBadge() {
  const { currentEmotion, emotionScores, confidence } = useEmotion();

  if (!currentEmotion) return null;

  const config = emotionConfig[currentEmotion];
  const confidencePct = Math.round(confidence * 100);
  const panelId = "emotion-score-panel";

  return (
    <div className="emotion-badge-container">
      <Popover.Root>
        <Popover.Trigger asChild>
          <button
            type="button"
            className="emotion-badge"
            style={{
              borderColor: config.color,
              backgroundColor: config.badgeColor,
            }}
            aria-label={`detected emotion: ${config.label}, ${confidencePct}% confidence. open for score details.`}
            id="emotion-badge-button"
            aria-controls={panelId}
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
            <ChevronDown
              className="emotion-badge-chevron"
              size={14}
              color={config.textColor}
              aria-hidden
            />
          </button>
        </Popover.Trigger>

        <Popover.Portal>
          <Popover.Content
            className="emotion-popover-content"
            style={{ borderColor: config.badgeColor }}
            side="bottom"
            align="end"
            sideOffset={8}
            id={panelId}
            onOpenAutoFocus={(e) => e.preventDefault()}
          >
            {emotionScores ? (
              <EmotionScoreBar scores={emotionScores} />
            ) : (
              <p className="emotion-popover-empty">no score breakdown for this turn.</p>
            )}
            <Popover.Arrow className="emotion-popover-arrow" width={12} height={6} />
          </Popover.Content>
        </Popover.Portal>
      </Popover.Root>
    </div>
  );
});
