"use client";

import { useEffect, useRef } from "react";

/**
 * Embeds a compact TradingView "single quote" widget for one symbol, showing
 * the live price and change for that instrument. The official embed script
 * reads its own text content (the JSON config), so we inject it dynamically
 * on the client instead of rendering a <script> tag through React - React
 * would not preserve the inline config that TradingView expects.
 */
export default function TradingViewQuote({ symbol }: { symbol: string }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Clear any previously injected widget so re-runs (and React StrictMode
    // double-invokes in dev) never stack duplicate quotes.
    container.innerHTML = "";

    const widget = document.createElement("div");
    widget.className = "tradingview-widget-container__widget";
    container.appendChild(widget);

    const script = document.createElement("script");
    script.type = "text/javascript";
    script.async = true;
    script.src =
      "https://s3.tradingview.com/external-embedding/embed-widget-single-quote.js";
    script.text = JSON.stringify({
      symbol,
      width: "100%",
      colorTheme: "light",
      isTransparent: true,
      locale: "en",
    });

    container.appendChild(script);
  }, [symbol]);

  return (
    <div
      ref={containerRef}
      className="tradingview-widget-container"
      style={{ width: "100%", height: "100px" }}
    />
  );
}
