"use client";

import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import Loader from "@/components/Loader";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/react";

export default function AppShell({ children }) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const hasLoaderBeenShown = sessionStorage.getItem("loaderShown");
    setLoading(!hasLoaderBeenShown);
  }, []);

  const handleLoaderFinish = () => {
    setLoading(false);
    sessionStorage.setItem("loaderShown", "true");
  };

  return (
    <>
      <AnimatePresence>
        {loading && <Loader onFinish={handleLoaderFinish} />}
      </AnimatePresence>

      {!loading && (
        <>
          <video
            className="fixed inset-0 h-full w-full object-cover z-0"
            src="/videos/Sunrise.mp4"
            autoPlay
            muted
            loop
            playsInline
          />
          <div className="fixed inset-0 z-10 bg-black/55" aria-hidden="true" />
          <div className="relative z-20">{children}</div>
        </>
      )}

      <SpeedInsights />
      <Analytics />
    </>
  );
}
