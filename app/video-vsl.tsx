"use client";

import { useEffect, useRef, useState } from "react";
import "plyr/dist/plyr.css";

// VSL do topo: começa sozinho e sem som (o celular só deixa assim). Ao tocar, volta do começo com som e controles.
export function VideoVsl() {
  const ref = useRef<HTMLVideoElement>(null);
  const player = useRef<{ destroy: () => void; play: () => void } | null>(null);
  const [comSom, setComSom] = useState(false);

  useEffect(() => () => player.current?.destroy(), []);

  async function ouvir() {
    const v = ref.current;
    if (!v) return;
    setComSom(true);
    v.loop = false;
    v.currentTime = 0;
    v.muted = false;
    const { default: Plyr } = await import("plyr");
    player.current = new Plyr(v, {
      controls: ["play", "progress", "current-time", "mute", "fullscreen"],
      iconUrl: "/plyr.svg",
      blankVideo: "",
      ratio: "9:16",
      hideControls: true,
      muted: false,
      tooltips: { controls: false, seek: true },
      fullscreen: { enabled: true, fallback: true, iosNative: true },
      i18n: { play: "Assistir", pause: "Pausar", mute: "Tirar o som", unmute: "Ligar o som", enterFullscreen: "Tela cheia", exitFullscreen: "Sair da tela cheia" },
    });
    v.play().catch(() => {});
  }

  return (
    <div className="vsl-video">
      <div className="vsl-quadro">
        <video ref={ref} autoPlay muted loop playsInline preload="auto" poster="/como-funciona.jpg" width={720} height={1280}>
          <source src="/vsl.mp4" type="video/mp4" />
        </video>
        {!comSom && (
          <button type="button" className="vsl-ouvir" onClick={ouvir}>
            <span className="vsl-ico" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="34" height="34"><path fill="currentColor" d="M3 10v4h4l5 5V5L7 10H3zm13.5 2A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>
            </span>
            <b>Seu vídeo já começou</b>
            <small>Toque para ouvir</small>
          </button>
        )}
      </div>
    </div>
  );
}
