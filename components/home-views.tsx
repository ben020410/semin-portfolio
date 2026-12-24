"use client";

import { useEffect, useState } from "react";
import { Eye } from "lucide-react";

import { visitForHome } from "@/lib/browser-visit";

async function loadViews() {
  const visitId = navigator.webdriver ? undefined : await visitForHome();
  const options: RequestInit = !visitId ? { method: "GET" } : {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-View-Counter": "1" },
    body: JSON.stringify({ visitId }),
  };
  return fetch("/api/views", {
    ...options,
    cache: "no-store",
    credentials: "same-origin",
  }).then(async response => {
    if (!response.ok) throw new Error("View count unavailable");
    const data = await response.json();
    if (!Number.isSafeInteger(data.views) || data.views < 0) throw new Error("Invalid view count");
    return data.views as number;
  });
}

export function HomeViews() {
  const [views, setViews] = useState<number | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let active = true;
    const load = () => {
      if (document.hidden) return;
      document.removeEventListener("visibilitychange", load);
      loadViews().then(value => { if (active) setViews(value); })
      .catch(() => { if (active) setFailed(true); });
    };
    if (document.hidden) document.addEventListener("visibilitychange", load);
    else load();
    return () => { active = false; document.removeEventListener("visibilitychange", load); };
  }, []);
  return <p className="home-views" title={failed ? "조회수를 일시적으로 불러올 수 없습니다." : "홈 누적 방문 횟수 · 30분간 활동이 없으면 새 방문으로 집계"}>
    <Eye size={15} aria-hidden="true"/><span>Home visits</span>
    <span aria-live="polite" aria-label="누적 방문 횟수">{views === null ? (failed ? "—" : "…") : new Intl.NumberFormat("en-US").format(views)}</span>
  </p>;
}
