import React from "react";
import { WorkStackItem } from "@/data/portfolio";

export function StackIcon({ type }: { type: WorkStackItem["iconType"] }) {
  switch (type) {
    case "react":
    case "reactnative":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
        </svg>
      );
    case "nextjs":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
          <circle cx="12" cy="12" r="9.5" />
          <path d="M9 16V8l7.5 9.5M15 8v5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "node":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
          <polygon points="12,2.5 20.5,7.2 20.5,16.8 12,21.5 3.5,16.8 3.5,7.2" strokeLinejoin="round" />
          <text x="12" y="14.5" textAnchor="middle" fontSize="7" fill="currentColor" stroke="none" fontWeight="700">
            JS
          </text>
        </svg>
      );
    case "express":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <text x="2" y="16" fontSize="12" fill="currentColor" fontWeight="600" fontFamily="monospace">
            ex
          </text>
        </svg>
      );
    case "php":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <ellipse cx="12" cy="12" rx="10" ry="6.5" />
          <text x="12" y="14.5" textAnchor="middle" fontSize="7" fill="currentColor" stroke="none" fontWeight="700">
            PHP
          </text>
        </svg>
      );
    case "mongodb":
    case "mongoose":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
          <path d="M12 3c3.5 3.8 5 7.2 5 10.2 0 3.2-2.2 5.4-5 6.8-2.8-1.4-5-3.6-5-6.8C7 10.2 8.5 6.8 12 3z" />
          <path d="M12 9v12" strokeLinecap="round" />
        </svg>
      );
    case "postgresql":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65">
          <ellipse cx="12" cy="6.5" rx="7.5" ry="3.2" />
          <path d="M4.5 6.5v10.5c0 1.8 3.4 3.2 7.5 3.2s7.5-1.4 7.5-3.2V6.5" />
          <path d="M4.5 11.8c0 1.8 3.4 3.2 7.5 3.2s7.5-1.4 7.5-3.2" />
        </svg>
      );
    case "prisma":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round">
          <path d="M12 3L4 17.5l8 3.5 8-3.5L12 3z" />
          <path d="M12 3v18" />
        </svg>
      );
    case "redis":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
          <polygon points="12,4 21,8.5 12,13 3,8.5" strokeLinejoin="round" />
          <path d="M3 12.5l9 4.5 9-4.5M3 16.5l9 4.5 9-4.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "docker":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <rect x="4" y="9" width="3" height="3" />
          <rect x="8" y="9" width="3" height="3" />
          <rect x="12" y="9" width="3" height="3" />
          <rect x="8" y="5.5" width="3" height="3" />
          <path d="M2 13.5h15.5c1.5 0 2.8-.6 3.5-1.8-.8 5-4 7.8-9.5 7.8-5.2 0-8.5-2.2-9.5-6z" strokeLinejoin="round" />
        </svg>
      );
    case "ts":
    case "js":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
          <text x="12" y="15.5" textAnchor="middle" fontSize="8.5" fill="currentColor" stroke="none" fontWeight="700">
            {type === "ts" ? "TS" : "JS"}
          </text>
        </svg>
      );
    case "tailwind":
    case "nativewind":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
          <path d="M6.5 10.5c1-2.5 2.7-3.5 5-3 2 .4 3 1.8 4.4 2.2 1.4.4 2.6-.1 3.6-1.7-1 2.5-2.7 3.5-5 3-2-.4-3-1.8-4.4-2.2-1.4-.4-2.6.1-3.6 1.7z" />
          <path d="M3.5 16c1-2.5 2.7-3.5 5-3 2 .4 3 1.8 4.4 2.2 1.4.4 2.6-.1 3.6-1.7-1 2.5-2.7 3.5-5 3-2-.4-3-1.8-4.4-2.2-1.4-.4-2.6.1-3.6 1.7z" />
        </svg>
      );
    case "html":
    case "css":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M4 3.5h16l-1.5 14.5L12 20.5 5.5 18 4 3.5z" strokeLinejoin="round" />
          <path d="M8.5 8.5h7l-.4 4.5-3.1 1-3.1-1" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "git":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
          <circle cx="7" cy="6" r="2.2" />
          <circle cx="17" cy="9" r="2.2" />
          <circle cx="7" cy="18" r="2.2" />
          <path d="M7 8.2v7.6M9.2 17c4 0 7.8-2 7.8-5.8" strokeLinecap="round" />
        </svg>
      );
    case "rest":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
          <circle cx="12" cy="12" r="9" />
          <path d="M13 7l-4 5.5h4L11 17l4-5.5h-4L13 7z" strokeLinejoin="round" />
        </svg>
      );
    case "linux":
    default:
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
          <rect x="3" y="4.5" width="18" height="15" rx="2.5" />
          <path d="M7.5 10l2.5 2-2.5 2M12 14h4.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}
