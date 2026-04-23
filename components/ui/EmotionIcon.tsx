"use client";

/**
 * EmotionIcon — Renders SVG icons for each emotion type.
 * No emojis — pure SVG for a sleek, professional design.
 */

import React from "react";
import {
  Sun,
  CloudRain,
  Flame,
  Shield,
  Zap,
  Leaf,
  MessageCircle,
} from "lucide-react";
import type { EmotionType } from "@/types/emotion";

interface EmotionIconProps {
  emotion: EmotionType;
  size?: number;
  className?: string;
  color?: string;
}

const iconMap: Record<EmotionType, React.ElementType> = {
  joy: Sun,
  sadness: CloudRain,
  anger: Flame,
  fear: Shield,
  surprise: Zap,
  disgust: Leaf,
  neutral: MessageCircle,
};

export default function EmotionIcon({
  emotion,
  size = 18,
  className = "",
  color,
}: EmotionIconProps) {
  const IconComponent = iconMap[emotion] ?? MessageCircle;
  return (
    <IconComponent
      size={size}
      className={className}
      color={color}
      strokeWidth={2}
    />
  );
}
