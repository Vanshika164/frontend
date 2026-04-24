"use client";

import React, { useCallback, useEffect, useId, useState, useSyncExternalStore } from "react";
import { ThreadPrimitive } from "@assistant-ui/react";
import { Activity, Radio, Sparkles, type LucideIcon } from "lucide-react";
import { EMOTION_ORDER, emotionConfig } from "@/lib/emotionConfig";
import { cn } from "@/lib/utils";
import EmotionIcon from "@/components/ui/EmotionIcon";
import type { EmotionType } from "@/types/emotion";
const HERO_GENERATIVE: {
  id: string;
  icon: LucideIcon;
  title: string;
  body: string;
}[] = [
  {
    id: "tone",
    icon: Sparkles,
    title: "tone-matched answers",
    body: "replies pick up your energy so the chat feels human, not generic.",
  },
  {
    id: "mood",
    icon: Activity,
    title: "live mood signal",
    body: "see the model's read on your emotional mix as the thread evolves.",
  },
  {
    id: "stream",
    icon: Radio,
    title: "streamed conversation",
    body: "smooth streaming with space to think, correct, and go deeper.",
  },
];

const GENERATIVE_MS = 5800;

function subscribePrefersReducedMotion(cb: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

function getPrefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** six around the hub; neutral only in the center (avoids duplicate + uneven 7-gon) */
const ORBIT_EMOTIONS = EMOTION_ORDER.filter((e) => e !== "neutral");

const STARTERS: { prompt: string; children: React.ReactNode }[] = [
  { prompt: "I'm feeling great today!", children: <>I&apos;m feeling great today!</> },
  { prompt: "I need someone to talk to...", children: "I need someone to talk to..." },
  { prompt: "I'm feeling really stressed", children: <>I&apos;m feeling really stressed</> },
  { prompt: "Let's brainstorm some ideas", children: <>Let&apos;s brainstorm some ideas</> },
  { prompt: "Tell me a funny joke", children: "Tell me a funny joke" },
];

export function WelcomeLanding() {
  const uid = useId();
  const [hoveredOrbit, setHoveredOrbit] = useState<number | null>(null);
  const [genIndex, setGenIndex] = useState(0);
  const [genUserStop, setGenUserStop] = useState(false);
  const [pauseInside, setPauseInside] = useState(false);
  const reducedMotion = useSyncExternalStore(
    subscribePrefersReducedMotion,
    getPrefersReducedMotion,
    () => false
  );

  useEffect(() => {
    if (reducedMotion || genUserStop || pauseInside) return;
    const t = window.setInterval(
      () => setGenIndex((i) => (i + 1) % HERO_GENERATIVE.length),
      GENERATIVE_MS
    );
    return () => window.clearInterval(t);
  }, [reducedMotion, genUserStop, pauseInside]);

  const onPickGenerative = useCallback((next: number) => {
    setGenIndex(next);
    setGenUserStop(true);
  }, []);

  const current = HERO_GENERATIVE[genIndex]!;
  const GenerativeIcon = current.icon;

  return (
    <section className="welcome-landing" aria-labelledby="welcome-hero-heading">
      <div className="welcome-landing__mesh" aria-hidden />
      <div className="welcome-landing__blobs" aria-hidden>
        <span className="welcome-landing__blob welcome-landing__blob--a" />
        <span className="welcome-landing__blob welcome-landing__blob--b" />
        <span className="welcome-landing__blob welcome-landing__blob--c" />
      </div>
      <div className="welcome-landing__glow welcome-landing__glow--top" aria-hidden />

      <div className="welcome-landing__shell">
        <div className="welcome-hero-stage">
          <div className="welcome-hero-card">
            <div className="welcome-hero-heading-block">
              <h2 id="welcome-hero-heading" className="welcome-hero-title">
                <span className="welcome-hero-title__lockup">
                  <span className="welcome-hero-title__line">What you feel shapes</span>
                  <span className="welcome-hero-title__line welcome-hero-title__line--grad">
                    every answer I give.
                  </span>
                </span>
              </h2>
              <p className="welcome-hero-lead">Your tone is the only prompt I need.</p>
            </div>
            <div
              className="welcome-hero-generative"
              role="group"
              aria-label="EmoChat feature highlights"
              onMouseEnter={() => setPauseInside(true)}
              onMouseLeave={() => setPauseInside(false)}
              onFocusCapture={() => setPauseInside(true)}
              onBlurCapture={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                  setPauseInside(false);
                }
              }}
            >
              {reducedMotion ? (
                <ol className="welcome-hero-generative__static">
                  {HERO_GENERATIVE.map((item) => {
                    const Icon = item.icon;
                    return (
                      <li key={item.id} className="welcome-hero-generative__static-item">
                        <span className="welcome-hero-generative__row">
                          <Icon
                            className="welcome-hero-generative__icon"
                            size={16}
                            strokeWidth={1.75}
                            aria-hidden
                          />
                          <span className="welcome-hero-generative__name">{item.title}</span>
                        </span>
                        <p className="welcome-hero-generative__body">{item.body}</p>
                      </li>
                    );
                  })}
                </ol>
              ) : (
                <>
                  <div key={current.id} className="welcome-hero-generative__frame" id={`${uid}-gen-view`}>
                    <div className="welcome-hero-generative__row">
                      <GenerativeIcon
                        className="welcome-hero-generative__icon"
                        size={16}
                        strokeWidth={1.75}
                        aria-hidden
                      />
                      <h3 className="welcome-hero-generative__name">{current.title}</h3>
                    </div>
                    <p className="welcome-hero-generative__body">{current.body}</p>
                  </div>
                  <div className="welcome-hero-generative__dots" role="group" aria-label="choose a highlight to stop rotation">
                    {HERO_GENERATIVE.map((item, i) => (
                      <button
                        key={item.id}
                        type="button"
                        className={cn("welcome-hero-generative__dot", i === genIndex && "is-on")}
                        aria-pressed={i === genIndex}
                        aria-label={item.title}
                        onClick={() => onPickGenerative(i)}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="welcome-art-panel" aria-hidden>
            <div className="welcome-orbit-wrap">
              <div
                className="welcome-orbit"
                style={
                  {
                    "--orbit-count": ORBIT_EMOTIONS.length,
                  } as React.CSSProperties
                }
              >
                <div className="welcome-orbit__ring">
                  {ORBIT_EMOTIONS.map((emotion, i) => {
                    const cfg = emotionConfig[emotion as EmotionType];
                    const isHover = hoveredOrbit === i;
                    return (
                      <div
                        key={emotion}
                        className={cn("welcome-orbit__node", isHover && "welcome-orbit__node--active")}
                        style={{ "--orbit-index": i } as React.CSSProperties}
                        onMouseEnter={() => setHoveredOrbit(i)}
                        onMouseLeave={() => setHoveredOrbit(null)}
                      >
                        <div className="welcome-orbit__node-balance">
                          <span
                            className="welcome-orbit__node-glow"
                            style={{
                              background: `linear-gradient(145deg, ${cfg.color}, ${cfg.gradientEnd})`,
                              opacity: isHover ? 0.85 : undefined,
                            }}
                          />
                          <span className="welcome-orbit__node-icon">
                            <EmotionIcon
                              emotion={emotion as EmotionType}
                              size={15}
                              color={isHover ? cfg.textColor : cfg.color}
                            />
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="welcome-orbit__core">
                  <EmotionIcon
                    emotion="neutral"
                    size={32}
                    color={emotionConfig.neutral.color}
                  />
                </div>
              </div>
            </div>
            <p className="welcome-orbit-legend">six channels in orbit · one thread</p>
          </div>
        </div>

        <div className="welcome-bridge" role="presentation" aria-hidden>
          <span className="welcome-bridge__line" />
          <span className="welcome-bridge__text">or start from below</span>
          <span className="welcome-bridge__line" />
        </div>

        <div className="welcome-starters-surface">
          <div className="welcome-starters-block">
            <p className="welcome-starters-label" id={`starters-${uid}`}>
              start here
            </p>
            <div
              className="welcome-suggestions welcome-suggestions--landing"
              role="group"
              aria-labelledby={`starters-${uid}`}
            >
              {STARTERS.map(({ prompt, children }) => (
                <ThreadPrimitive.Suggestion
                  key={prompt}
                  prompt={prompt}
                  className={cn("suggestion-chip", "suggestion-chip--lift")}
                  clearComposer={false}
                >
                  {children}
                </ThreadPrimitive.Suggestion>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
