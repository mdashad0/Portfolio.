import React from "react";
import {
  Brain,
  Code2,
  Cpu,
  Database,
  Eye,
  GitBranch,
  Layers,
  Network,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";

/**
 * High-contrast technology icons engineered to look crisp in both dark and light themes.
 */
export function TechIcon({ iconKey }: { iconKey: string }) {
  switch (iconKey) {
    case "python":
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none">
          <path
            d="M11.9 2C7.8 2 8.2 3.8 8.2 3.8v2h3.9v.7H6.6S4 6.2 4 10.3s2.3 3.9 2.3 3.9h1.3v-1.9s-.1-2.3 2.2-2.3h4s2.1 0 2.1-2V4.1S16.2 2 11.9 2Zm-2 1.2a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5Z"
            fill="#3776AB"
          />
          <path
            d="M12.1 22c4.1 0 3.7-1.8 3.7-1.8v-2h-3.9v-.7h5.5S20 17.8 20 13.7s-2.3-3.9-2.3-3.9h-1.3v1.9s.1 2.3-2.2 2.3h-4s-2.1 0-2.1 2v3.9S7.8 22 12.1 22Zm2-1.2a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Z"
            fill="#FFD43B"
          />
        </svg>
      );
    case "java":
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none">
          <path
            d="M8.5 16.5c-1.5.5-2.5 1.1-2.5 1.7 0 1.1 2.7 1.8 6 1.8s6-.7 6-1.8c0-.6-1-1.2-2.5-1.7M9 13.5c-1.2.4-1.8.9-1.8 1.3 0 .8 2.2 1.3 4.8 1.3s4.8-.5 4.8-1.3c0-.4-.6-.9-1.8-1.3M13.5 3.5c1.5 2-2 3.2-1 5.3.7 1.4 2.3 1.7 1 3.7M10.5 4.5c1 1.6-1.5 2.6-.7 4.2"
            stroke="#EA580C"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );
    case "cpp":
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none">
          <polygon
            points="12,2 21,7 21,17 12,22 3,17 3,7"
            fill="#2563EB"
            fillOpacity="0.16"
            stroke="#3B82F6"
            strokeWidth="1.6"
          />
          <text
            x="12"
            y="14.2"
            textAnchor="middle"
            fontSize="7.2"
            fontWeight="700"
            fill="#60A5FA"
            fontFamily="monospace"
          >
            C++
          </text>
        </svg>
      );
    case "javascript":
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none">
          <rect x="3" y="3" width="18" height="18" rx="3.5" fill="#F7DF1E" />
          <text
            x="14.5"
            y="17.5"
            textAnchor="middle"
            fontSize="9"
            fontWeight="800"
            fill="#111827"
            fontFamily="sans-serif"
          >
            JS
          </text>
        </svg>
      );
    case "react":
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none">
          <circle cx="12" cy="12" r="2.1" fill="#06B6D4" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#06B6D4" strokeWidth="1.4" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(60 12 12)"
            stroke="#06B6D4"
            strokeWidth="1.4"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(120 12 12)"
            stroke="#06B6D4"
            strokeWidth="1.4"
          />
        </svg>
      );
    case "nextjs":
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0 text-slate-900 dark:text-white" fill="none">
          <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.6" />
          <path d="M8.5 16V8l7.8 9.8M15.5 8v5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case "html":
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none">
          <path d="M4 3l1.5 16.2L12 21l6.5-1.8L20 3H4Z" fill="#E34F26" fillOpacity="0.2" stroke="#E34F26" strokeWidth="1.6" />
          <path d="M8 8h8l-.4 3.5H8.5l.3 3 3.2 1 3.2-1 .2-1.8" stroke="#F97316" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "css":
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none">
          <path d="M4 3l1.5 16.2L12 21l6.5-1.8L20 3H4Z" fill="#2563EB" fillOpacity="0.2" stroke="#3B82F6" strokeWidth="1.6" />
          <path d="M8 8h8l-4 3.5h3.5l-.4 3.4-3.1 1-3.1-1" stroke="#60A5FA" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "bootstrap":
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none">
          <rect x="3" y="3" width="18" height="18" rx="4.5" fill="#7952B3" />
          <text
            x="12"
            y="16"
            textAnchor="middle"
            fontSize="12"
            fontWeight="700"
            fill="#FFFFFF"
            fontFamily="sans-serif"
          >
            B
          </text>
        </svg>
      );
    case "nodejs":
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none">
          <polygon
            points="12,2.2 20.5,7.1 20.5,16.9 12,21.8 3.5,16.9 3.5,7.1"
            fill="#22C55E"
            fillOpacity="0.16"
            stroke="#22C55E"
            strokeWidth="1.6"
          />
          <text
            x="12"
            y="14.3"
            textAnchor="middle"
            fontSize="7"
            fontWeight="700"
            fill="#4ADE80"
            fontFamily="monospace"
          >
            JS
          </text>
        </svg>
      );
    case "express":
      return <Terminal className="w-4 h-4 text-slate-800 dark:text-slate-200 shrink-0" />;
    case "fastapi":
      return <Zap className="w-4 h-4 text-teal-500 shrink-0" />;
    case "mongodb":
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" fill="none">
          <path
            d="M12 2.5C9.2 6.4 7.5 9.6 7.5 13.1c0 3.2 1.9 5.5 4.5 6.8 2.6-1.3 4.5-3.6 4.5-6.8 0-3.5-1.7-6.7-4.5-10.6Z"
            fill="#10B981"
            fillOpacity="0.22"
            stroke="#10B981"
            strokeWidth="1.6"
          />
          <path d="M12 10v11.5" stroke="#34D399" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "mysql":
      return <Database className="w-4 h-4 text-sky-500 shrink-0" />;
    case "ml":
      return <Brain className="w-4 h-4 text-violet-500 shrink-0" />;
    case "dl":
      return <Layers className="w-4 h-4 text-blue-500 shrink-0" />;
    case "neural":
      return <Network className="w-4 h-4 text-cyan-500 shrink-0" />;
    case "vision":
      return <Eye className="w-4 h-4 text-indigo-400 shrink-0" />;
    case "tensorflow":
      return <Cpu className="w-4 h-4 text-orange-500 shrink-0" />;
    case "pytorch":
      return <Sparkles className="w-4 h-4 text-rose-500 shrink-0" />;
    case "sklearn":
    case "numpy":
    case "pandas":
      return <Code2 className="w-4 h-4 text-cyan-500 shrink-0" />;
    case "git":
      return <GitBranch className="w-4 h-4 text-orange-500 shrink-0" />;
    case "github":
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 text-slate-900 dark:text-white shrink-0" fill="currentColor">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-1.05-.01-1.91-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.35 1.12 2.92.85.09-.67.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.38 9.38 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.81 0 .27.18.6.69.49A10.24 10.24 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z"
          />
        </svg>
      );
    case "vscode":
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none">
          <path
            d="M17.5 3 8.5 11.4 4.7 8.5 3 9.7v4.6l1.7 1.2 3.8-2.9L17.5 21l3.5-1.7V4.7L17.5 3Zm0 4.3v9.4l-5.3-4.7 5.3-4.7Z"
            fill="#3B82F6"
          />
        </svg>
      );
    default:
      return <Code2 className="w-4 h-4 text-blue-500 shrink-0" />;
  }
}
