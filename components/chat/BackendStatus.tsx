"use client";

import React, { useEffect, useState } from "react";
import { checkBackendHealth } from "@/lib/api";

type Status = "checking" | "online" | "offline";

function BackendStatus() {
  const [status, setStatus] = useState<Status>("checking");

  useEffect(() => {
    let cancelled = false;

    async function ping() {
      setStatus("checking");
      const ok = await checkBackendHealth();
      if (!cancelled) setStatus(ok ? "online" : "offline");
    }

    void ping();
    const id = setInterval(ping, 20000);
    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, []);

  const label =
    status === "online"
      ? "api reachable"
      : status === "offline"
        ? "api unreachable"
        : "checking connection";

  return (
    <div
      className="backend-status"
      data-status={status}
      title={label}
      role="status"
      aria-live="polite"
      aria-label={label}
    >
      <span className="backend-status-dot" aria-hidden />
      <span className="backend-status-text">
        {status === "checking" && "…"}
        {status === "online" && "live"}
        {status === "offline" && "off"}
      </span>
    </div>
  );
}

export default React.memo(BackendStatus);
