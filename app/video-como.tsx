"use client";

import { useEffect, useRef } from "react";
import "plyr/dist/plyr.css";

// Player do vídeo "por dentro do app" na seção Como funciona (Plyr, com as cores do site)
export function VideoComo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    let player: { destroy: () => void } | null = null;
    let vivo = true;
    import("plyr").then(({ default: Plyr }) => {
      if (!vivo || !ref.current) return;
      player = new Plyr(ref.current, {
        controls: ["play-large", "play", "progress", "current-time", "mute", "fullscreen"],
        iconUrl: "/plyr.svg",
        blankVideo: "",
        ratio: "9:16",
        hideControls: true,
        resetOnEnd: true,
        tooltips: { controls: false, seek: true },
        fullscreen: { enabled: true, fallback: true, iosNative: true },
        i18n: {
          play: "Assistir",
          pause: "Pausar",
          played: "Assistido",
          buffered: "Carregado",
          currentTime: "Tempo atual",
          duration: "Duração",
          mute: "Tirar o som",
          unmute: "Ligar o som",
          enterFullscreen: "Tela cheia",
          exitFullscreen: "Sair da tela cheia",
          seek: "Avançar",
          seekLabel: "{currentTime} de {duration}",
        },
      });
    });
    return () => {
      vivo = false;
      player?.destroy();
    };
  }, []);

  return (
    <div className="como-video">
      <div className="como-player">
        <video ref={ref} playsInline preload="none" poster="/como-funciona.jpg" width={540} height={960} controls>
          <source src="/como-funciona.mp4" type="video/mp4" />
        </video>
      </div>
    </div>
  );
}
