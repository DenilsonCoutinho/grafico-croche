"use client";
import { useState } from "react";

type Props = {
  id: string;
  value: string;
  onChange: (v: string) => void;
  autoComplete: string;
};

/** Campo de senha com o "olho" para mostrar ou esconder o que foi digitado. */
export function CampoSenha({ id, value, onChange, autoComplete }: Props) {
  const [ver, setVer] = useState(false);
  return (
    <div className="campo-senha">
      <input
        id={id}
        type={ver ? "text" : "password"}
        autoComplete={autoComplete}
        required
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      <button
        type="button"
        className="olho"
        onClick={() => setVer((v) => !v)}
        aria-label={ver ? "Esconder a senha" : "Mostrar a senha"}
        aria-pressed={ver}
        title={ver ? "Esconder a senha" : "Mostrar a senha"}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
          <circle cx="12" cy="12" r="3" />
          {ver && <path d="M3 3l18 18" />}
        </svg>
      </button>
    </div>
  );
}
