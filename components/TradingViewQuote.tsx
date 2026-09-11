"use client";

import { useEffect, useRef } from "react";

/**
 * Embeds a compact TradingView "single quote" widget for one symbol, showing
 * the live price and change for that instrument. The official embed script
 * reads its own text content (the JSON config), so we inject it dynamically
 * on the client instead of rendering a <script> tag through React - React
 * would not preserve the inline config that TradingView expects.
 *
 * The widget is lazy-loaded: it only mounts once the card scrolls near the
 * viewport, so six embeds don't all block the main thread during the initial
 * paint (which keeps Total Blocking Time low).
 */
export default function TradingViewQuote({ symbol }: { symbol: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const loadedRef = useRef(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Fall back to loading immediately if the browser lacks IntersectionObserver.
    if (typeof IntersectionObserver === "undefined") {
      injectWidget(container, symbol);
      loadedRef.current = true;
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting) && !loadedRef.current) {
          loadedRef.current = true;
          observer.disconnect();
          injectWidget(container, symbol);
        }
      },
      // Start loading a little before the card enters the viewport so the quote
      // is already there when the reader scrolls to it.
      { rootMargin: "200px" }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [symbol]);

  return <div ref={containerRef} className="tradingview-widget-container" />;
}

function injectWidget(container: HTMLDivElement, symbol: string) {
  // Clear any previously injected widget so re-runs never stack duplicates.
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
}
