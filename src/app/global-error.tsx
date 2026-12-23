"use client";

import * as React from "react";
import Link from "next/link";
import { BRAND_MARK_PATH } from "../components/brand-assets";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  React.useEffect(() => {
    console.error("[app] Fatal global error.", error.digest ?? "no-digest");
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          backgroundColor: "#000000",
          color: "#ffffff",
          fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "24px",
        }}
      >
        <main
          style={{
            maxWidth: "560px",
            width: "100%",
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "20px",
          }}
        >
          <svg
            width="44"
            height="38"
            viewBox="0 0 281 242"
            fill="#ffffff"
            aria-hidden="true"
          >
            <path d={BRAND_MARK_PATH} />
          </svg>

          <p
            style={{
              margin: 0,
              fontSize: "12px",
              fontWeight: 700,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#00B7FF",
            }}
          >
            Application Error
          </p>

          <h1
            style={{
              margin: 0,
              fontSize: "clamp(1.75rem, 5vw, 2.75rem)",
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: "-0.025em",
            }}
          >
            Something went wrong while loading this page.
          </h1>

          <p
            style={{
              margin: 0,
              fontSize: "15px",
              lineHeight: 1.6,
              color: "#d4d4d8",
              maxWidth: "420px",
            }}
          >
            Please refresh or try again. If the problem continues, return to the homepage and try navigating again.
          </p>

          {error.digest && (
            <p
              style={{
                margin: 0,
                fontSize: "12px",
                fontFamily: "ui-monospace, SFMono-Regular, monospace",
                color: "#71717a",
              }}
            >
              Reference ID: {error.digest}
            </p>
          )}

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: "12px",
              paddingTop: "8px",
            }}
          >
            <button
              type="button"
              onClick={reset}
              style={{
                height: "44px",
                padding: "0 24px",
                borderRadius: "9999px",
                border: "none",
                cursor: "pointer",
                background: "linear-gradient(135deg, #064BFF 0%, #1677FF 52%, #00B7FF 100%)",
                color: "#ffffff",
                fontSize: "14px",
                fontWeight: 600,
              }}
            >
              Try Again
            </button>
            <Link
              href="/"
              style={{
                height: "44px",
                padding: "0 24px",
                borderRadius: "9999px",
                border: "1px solid rgba(255,255,255,0.18)",
                backgroundColor: "#000000",
                color: "#ffffff",
                fontSize: "14px",
                fontWeight: 600,
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                textDecoration: "none",
              }}
            >
              Return Home
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
