"use client";
import { useEffect, useState } from "react";
import { campusSnapshot } from "@/lib/projects";

export function CampusVisitors() {
  const [count, setCount] = useState(campusSnapshot);
  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/campus-visitors", {signal: controller.signal})
      .then(r => r.ok ? r.json() : null)
      .then(data => { if (Number.isSafeInteger(data?.count) && data.count >= 0) setCount(data.count); })
      .catch(() => {});
    return () => controller.abort();
  }, []);
  return <>{count.toLocaleString("en-US")} visitors</>;
}
