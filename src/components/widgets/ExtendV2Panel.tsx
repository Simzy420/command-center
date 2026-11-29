import { useState } from 'react';
import { EXTEND_V2_EMBED_URL, EXTEND_V2_SPACE_URL } from '@/adapters/wan/extendV2';
import { embedFrameAccepted } from '@/lib/embedFrame';

export function ExtendV2Panel() {
  const [embedBlocked, setEmbedBlocked] = useState(false);

  return (
    <div className="space-y-3">
      <p className="text-[11px] uppercase tracking-wider text-fuchsia-200/70">Extend v2 · Fast Preview · Runpod</p>
      <p className="text-sm leading-relaxed text-white/70">
        Generate and extend on the v2 Space: sex-act presets, 5-step chains, slow-mo stretcher, and the clip vault. The
        first run can take a few minutes while the Runpod worker starts.
      </p>
      <a href={EXTEND_V2_SPACE_URL} target="_blank" rel="noreferrer" className="hud-btn-primary min-h-[48px] w-full">
        Open Extend v2
      </a>
      {embedBlocked ? (
        <p className="text-xs leading-relaxed text-white/55">
          This page can&apos;t embed the Space. Open Extend v2 still opens it in a new tab.
        </p>
      ) : (
        <>
          <p className="text-xs leading-relaxed text-white/55">
            Same Space, embedded. If the frame stays blank, use Open Extend v2.
          </p>
          <iframe
            title="Wan 2.2 Extend v2"
            src={EXTEND_V2_EMBED_URL}
            className="h-[28rem] w-full rounded-2xl border border-white/10 bg-black"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            onLoad={(event) => {
              if (!embedFrameAccepted(event.currentTarget)) setEmbedBlocked(true);
            }}
          />
        </>
      )}
    </div>
  );
}
