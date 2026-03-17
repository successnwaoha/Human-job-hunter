"use client";

import { useRef, useState } from "react";
import { Loader2 } from "lucide-react";

interface GoogleFormEmbedProps {
  formUrl?: string;
  onSubmit?: () => void;
}

const DEFAULT_FORM = "https://docs.google.com/forms/d/e/1FAIpQLSeyPZ7t5PNJxZMBZd6jCWvDqg3RwLqzT1UemPW1ubwPGidpnQ/viewform?embedded=true";

export function GoogleFormEmbed({ formUrl = DEFAULT_FORM, onSubmit }: GoogleFormEmbedProps) {
  const [isLoading, setIsLoading] = useState(true);
  // We track how many times the iframe has loaded.
  // 0 = Initial mount
  // 1 = Form content loaded
  // 2 = Form submitted (Thank you page loaded)
  const loadCount = useRef(0);

  const handleIframeLoad = () => {
    setIsLoading(false);
    loadCount.current += 1;

    // The first load (1) is the form appearing.
    // The second load (2) happens when the user clicks submit and the "Thank you" page appears.
    if (loadCount.current > 1 && onSubmit) {
      onSubmit();
    }
  };

  return (
    <div className="w-full relative min-h-[600px] bg-white rounded-xl overflow-hidden">
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-slate-50 z-10">
          <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
        </div>
      )}
      <iframe
        src={formUrl}
        width="100%"
        height="100%"
        frameBorder="0"
        marginHeight={0}
        marginWidth={0}
        className="w-full h-full min-h-[600px]"
        onLoad={handleIframeLoad}
      >
        Loading…
      </iframe>
    </div>
  );
}