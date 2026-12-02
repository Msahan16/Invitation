import React, { useEffect, useRef, useState } from 'react';

interface EnvelopeCoverProps {
  onOpeningStart: () => void;
  onAnimationDone: () => void;
}

export const EnvelopeCover: React.FC<EnvelopeCoverProps> = ({
  onOpeningStart,
  onAnimationDone,
}) => {
  const [stage, setStage] = useState<'sealed' | 'opening' | 'done'>('sealed');
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const handleOpen = () => {
    if (stage !== 'sealed') return;
    setStage('opening');
    onOpeningStart();

    timersRef.current.push(
      window.setTimeout(() => {
        setStage('done');
      }, 620),
      window.setTimeout(() => {
        onAnimationDone();
      }, 980),
    );
  };

  return (
    <div
      className={`envelope-overlay ${stage === 'done' ? 'is-done' : ''}`}
      style={{
        background:
          stage === 'sealed'
            ? 'radial-gradient(circle at top center, #fffef9 0%, #f9f2e3 58%, #f3ead7 100%)'
            : 'transparent',
        transition: 'background 0.55s ease, opacity 0.36s ease',
      }}
    >
      {/* Full-Card Luxury Envelope that parts smoothly upward & downward */}
      <div
        className="envelope-shell"
        role="button"
        tabIndex={0}
        aria-label="Tap the seal to open wedding invitation"
        onClick={handleOpen}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleOpen();
          }
        }}
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: 460,
          height: 'min(94dvh, 780px)',
          minHeight: 580,
          borderRadius: 28,
          overflow: 'hidden',
          border:
            stage === 'sealed'
              ? '1px solid rgba(212, 175, 55, 0.45)'
              : '1px solid rgba(212, 175, 55, 0)',
          boxShadow:
            stage === 'sealed'
              ? '0 26px 64px -16px rgba(143, 107, 30, 0.28), 0 8px 24px rgba(42, 33, 24, 0.06)'
              : 'none',
          transition: 'border-color 0.4s ease, box-shadow 0.4s ease',
          cursor: stage === 'sealed' ? 'pointer' : 'default',
          userSelect: 'none',
        }}
      >
        {/* Lower Envelope Pocket Fold — glides smoothly downward */}
        <div
          className={`envelope-bottom-part ${stage !== 'sealed' ? 'is-open' : ''}`}
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 2,
            pointerEvents: 'none',
          }}
        >
          <svg
            viewBox="0 0 460 780"
            preserveAspectRatio="none"
            aria-hidden="true"
            style={{ width: '100%', height: '100%', display: 'block' }}
          >
            <defs>
              <linearGradient id="envSideLeft" x1="0%" y1="0%" x2="100%" y2="50%">
                <stop offset="0%" stopColor="#FFFBF2" />
                <stop offset="100%" stopColor="#F5E9CE" />
              </linearGradient>
              <linearGradient id="envSideRight" x1="100%" y1="0%" x2="0%" y2="50%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#F3E5C7" />
              </linearGradient>
              <linearGradient id="envBottom" x1="50%" y1="0%" x2="50%" y2="100%">
                <stop offset="0%" stopColor="#FFFDF8" />
                <stop offset="100%" stopColor="#F6E9CE" />
              </linearGradient>
            </defs>

            <rect x="0" y="310" width="460" height="470" fill="#FAF1DF" />
            <polygon points="0,310 230,445 0,780" fill="url(#envSideLeft)" />
            <polygon points="460,310 230,445 460,780" fill="url(#envSideRight)" />
            <polygon
              points="0,415 230,365 460,415 460,780 0,780"
              fill="url(#envBottom)"
              stroke="rgba(196, 158, 72, 0.35)"
              strokeWidth="1.2"
            />
            <path
              d="M1 311 L230 445 L459 311"
              fill="none"
              stroke="rgba(255,255,255,0.68)"
              strokeWidth="1.5"
            />
            <path
              d="M1 417 L230 367 L459 417"
              fill="none"
              stroke="rgba(170,130,45,0.2)"
              strokeWidth="1"
            />
            <path
              d="M2 420 L230 371 L458 420"
              fill="none"
              stroke="rgba(255,255,255,0.62)"
              strokeWidth="1"
            />
            <path
              d="M2 777 L2 417 M458 777 L458 417"
              fill="none"
              stroke="rgba(255,255,255,0.52)"
              strokeWidth="1"
            />
          </svg>

          {/* Bottom Text Prompt */}
          <div
            style={{
              position: 'absolute',
              bottom: '13%',
              left: 0,
              right: 0,
              textAlign: 'center',
              padding: '0 24px',
            }}
          >
            <p
              className="font-serif-luxury"
              style={{
                margin: 0,
                fontSize: 21,
                fontStyle: 'italic',
                color: '#574837',
              }}
            >
              Dear Family &amp; Friends
            </p>
            <p
              style={{
                margin: '10px 0 0',
                fontSize: 10.5,
                fontWeight: 600,
                letterSpacing: '0.26em',
                textTransform: 'uppercase',
                color: '#8D775A',
              }}
            >
              Tap The Seal To Open
            </p>
          </div>
        </div>

        {/* Top Triangular Envelope Flap — glides smoothly upward */}
        <div
          className={`envelope-top-part ${stage !== 'sealed' ? 'is-open' : ''}`}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '53%',
            zIndex: 3,
            pointerEvents: 'none',
          }}
        >
          <svg
            viewBox="0 0 460 412"
            preserveAspectRatio="none"
            style={{
              width: '100%',
              height: '100%',
              display: 'block',
              filter: 'drop-shadow(0 12px 16px rgba(100, 72, 25, 0.2))',
            }}
          >
            <defs>
              <linearGradient id="envTopFlap" x1="50%" y1="0%" x2="50%" y2="100%">
                <stop offset="0%" stopColor="#FFFDF8" />
                <stop offset="72%" stopColor="#FAF1DE" />
                <stop offset="100%" stopColor="#F2E4C6" />
              </linearGradient>
            </defs>
            <path
              d="M 0,0 L 460,0 L 460,326 L 244,404 Q 230,410 216,404 L 0,326 Z"
              fill="url(#envTopFlap)"
              stroke="rgba(212, 175, 55, 0.45)"
              strokeWidth="1.4"
            />
            <path
              d="M8 8 H452 V320 L243 396 Q230 401 217 396 L8 320 Z"
              fill="none"
              stroke="rgba(255,255,255,0.72)"
              strokeWidth="1.1"
            />
          </svg>

          {/* Subtle Bismillah on upper flap */}
          <div
            style={{
              position: 'absolute',
              top: '26%',
              left: 0,
              right: 0,
              textAlign: 'center',
            }}
          >
            <p
              className="font-arabic"
              style={{
                margin: 0,
                fontSize: 22,
                color: '#A17A26',
              }}
            >
              بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
            </p>
          </div>
        </div>

        {/* Center Scalloped White-and-Gold Medallion Seal */}
        <div
          className={`envelope-seal-medallion ${stage !== 'sealed' ? 'is-opening' : ''}`}
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: stage === 'sealed' ? 'translate(-50%, -50%)' : undefined,
            width: 176,
            height: 176,
            zIndex: 5,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            filter: 'drop-shadow(0 14px 26px rgba(120, 88, 28, 0.24))',
          }}
        >
          <svg viewBox="0 0 180 180" width="176" height="176" aria-hidden="true">
            <defs>
              <radialGradient id="scallopPearl" cx="42%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="68%" stopColor="#FAF4E7" />
                <stop offset="100%" stopColor="#E9D8B4" />
              </radialGradient>
              <linearGradient id="medallionGold" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F2DF9F" />
                <stop offset="45%" stopColor="#C99E32" />
                <stop offset="100%" stopColor="#8F6B1E" />
              </linearGradient>
              <radialGradient id="goldHeart3d" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#FFF7D6" />
                <stop offset="35%" stopColor="#E3BF5A" />
                <stop offset="78%" stopColor="#B88725" />
                <stop offset="100%" stopColor="#7C5811" />
              </radialGradient>
            </defs>

            {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
              <circle
                key={angle}
                cx={90 + 50 * Math.cos((angle * Math.PI) / 180)}
                cy={90 + 50 * Math.sin((angle * Math.PI) / 180)}
                r="29"
                fill="url(#scallopPearl)"
                stroke="#DFC996"
                strokeWidth="1.2"
              />
            ))}

            <circle cx="90" cy="90" r="62" fill="url(#scallopPearl)" />
            <circle
              cx="90"
              cy="90"
              r="54"
              fill="none"
              stroke="url(#medallionGold)"
              strokeWidth="1.2"
              strokeOpacity="0.65"
            />
            <circle
              cx="90"
              cy="90"
              r="46"
              fill="none"
              stroke="#C99E32"
              strokeWidth="1.5"
              strokeDasharray="3 4"
              strokeOpacity="0.7"
            />
            <circle
              cx="90"
              cy="90"
              r="34"
              fill="#FFFDF8"
              stroke="url(#medallionGold)"
              strokeWidth="1.3"
            />
            <path
              d="M90 112 C86 108.5 67 95.5 67 82.8 C67 75 73 70 79.8 70 C84.5 70 88 72.8 90 76 C92 72.8 95.5 70 100.2 70 C107 70 113 75 113 82.8 C113 95.5 94 108.5 90 112 Z"
              fill="url(#goldHeart3d)"
              stroke="#FFF2C2"
              strokeWidth="0.9"
            />
          </svg>
        </div>
      </div>
    </div>
  );
};
