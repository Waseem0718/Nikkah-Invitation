import { useState, type FormEvent } from 'react';
import { RotateCcw, Sparkles } from 'lucide-react';
import { weddingData } from '../data/weddingData';
import { ambientMusic } from '../utils/ambientMusic';
import { submitDuaToPrivateSheet } from '../utils/duaSubmission';

const MAX_WISH_LENGTH = 220;
const MAX_NAME_LENGTH = 60;

const BG_LANTERNS = [
  { left: '10%', size: 22, delay: '0s', duration: '13s' },
  { left: '26%', size: 16, delay: '3.5s', duration: '16s' },
  { left: '72%', size: 18, delay: '1.8s', duration: '14s' },
  { left: '88%', size: 24, delay: '5s', duration: '17s' },
];

const SKY_STARS = [
  { top: '12%', left: '12%', size: 4, delay: '0s' },
  { top: '18%', left: '34%', size: 3, delay: '1.2s' },
  { top: '10%', left: '62%', size: 4, delay: '0.6s' },
  { top: '24%', left: '82%', size: 3, delay: '2.1s' },
  { top: '34%', left: '18%', size: 3, delay: '1.7s' },
  { top: '30%', left: '74%', size: 4, delay: '0.9s' },
];

const TRAIL_SPARKS = [
  { offsetX: '-18px', delay: '0.15s', size: 6 },
  { offsetX: '14px', delay: '0.35s', size: 5 },
  { offsetX: '-8px', delay: '0.55s', size: 7 },
  { offsetX: '20px', delay: '0.75s', size: 5 },
  { offsetX: '-14px', delay: '0.95s', size: 6 },
  { offsetX: '6px', delay: '1.15s', size: 5 },
];

export function DuaLanternSection() {
  const [guestName, setGuestName] = useState('');
  const [wishInput, setWishInput] = useState('');
  const [submittedWish, setSubmittedWish] = useState('');
  const [submittedName, setSubmittedName] = useState('');
  const [released, setReleased] = useState(false);
  const [launchKey, setLaunchKey] = useState(0);

  const handleRelease = (e: FormEvent) => {
    e.preventDefault();
    const trimmedWish = wishInput.trim();
    const trimmedName = guestName.trim();
    const displayWish = trimmedWish || weddingData.duaLantern.defaultWish;

    setSubmittedWish(displayWish);
    setSubmittedName(trimmedName);
    setReleased(true);
    setLaunchKey((prev) => prev + 1);
    ambientMusic.playLanternChime();

    // Save privately to the family's Google Sheet (when configured)
    if (trimmedWish || trimmedName) {
      void submitDuaToPrivateSheet({
        guestName: trimmedName || 'Anonymous Well-Wisher',
        wish: displayWish,
        submittedAt: new Date().toISOString(),
      });
    }
  };

  const handleReplay = () => {
    setReleased(false);
    setGuestName('');
    setWishInput('');
    setSubmittedWish('');
    setSubmittedName('');
  };

  return (
    <section
      id="dua-lantern"
      className="section-container reveal"
      aria-label="Send Your Duas and Blessings"
    >
      <span className="eyebrow">Release a Dua Lantern</span>
      <h2 className="section-title">{weddingData.duaLantern.title}</h2>
      <div className="ornament-divider" aria-hidden="true">
        <span className="ornament-diamond" />
      </div>

      <div className="lantern-stage">
        {/* Subtle evening stars & crescent moon */}
        <div className="lantern-sky-decor" aria-hidden="true">
          {SKY_STARS.map((star, idx) => (
            <span
              key={`sky-star-${idx}`}
              className="sky-star"
              style={{
                top: star.top,
                left: star.left,
                width: `${star.size}px`,
                height: `${star.size}px`,
                animationDelay: star.delay,
              }}
            />
          ))}

          <svg className="sky-crescent" viewBox="0 0 64 64" width="44" height="44">
            <path
              d="M36 10a20 20 0 1 0 16 32.8A16.5 16.5 0 1 1 36 10z"
              fill="#F3DFB8"
              fillOpacity="0.88"
            />
          </svg>

          {BG_LANTERNS.map((item, idx) => (
            <span
              key={`bg-lantern-${idx}`}
              className="bg-mini-lantern"
              style={{
                left: item.left,
                width: `${item.size}px`,
                height: `${Math.round(item.size * 1.35)}px`,
                animationDelay: item.delay,
                animationDuration: item.duration,
              }}
            />
          ))}
        </div>

        <p className="lantern-intro">{weddingData.duaLantern.intro}</p>

        {/* Central glowing Islamic Dua Lantern */}
        <div className="lantern-canvas" aria-live="polite">
          <div
            key={launchKey}
            className={`main-lantern-wrap ${released ? 'is-released' : ''}`}
          >
            <svg
              className="main-lantern-svg"
              viewBox="0 0 120 160"
              width="108"
              height="144"
              aria-hidden="true"
            >
              <defs>
                <radialGradient id="lanternInnerGlow" cx="50%" cy="55%" r="55%">
                  <stop offset="0%" stopColor="#FFF7E0" />
                  <stop offset="48%" stopColor="#F0CF8E" />
                  <stop offset="85%" stopColor="#B89B6A" />
                  <stop offset="100%" stopColor="#796172" />
                </radialGradient>
                <radialGradient id="lanternAura" cx="50%" cy="52%" r="50%">
                  <stop offset="0%" stopColor="#F3DFB8" stopOpacity="0.55" />
                  <stop offset="100%" stopColor="#F3DFB8" stopOpacity="0" />
                </radialGradient>
              </defs>

              <circle cx="60" cy="84" r="56" fill="url(#lanternAura)" />

              {/* Top finial ring */}
              <circle cx="60" cy="14" r="6" fill="none" stroke="#E8CE99" strokeWidth="2.2" />
              <path d="M44 34 Q60 16 76 34 Z" fill="#B89B6A" stroke="#F3DFB8" strokeWidth="1.2" />

              {/* Lantern glowing body */}
              <path
                d="M34 38 L86 38 L94 84 L82 124 L38 124 L26 84 Z"
                fill="url(#lanternInnerGlow)"
                stroke="#F3DFB8"
                strokeWidth="2"
              />

              {/* Islamic geometric lattice overlay */}
              <polygon
                points="60,48 76,82 60,114 44,82"
                fill="none"
                stroke="#5B4657"
                strokeOpacity="0.5"
                strokeWidth="1.4"
              />
              <line
                x1="34"
                y1="82"
                x2="86"
                y2="82"
                stroke="#5B4657"
                strokeOpacity="0.35"
                strokeWidth="1.1"
              />
              <circle cx="60" cy="82" r="5" fill="#FFF9EB" fillOpacity="0.92" />

              {/* Lantern base & tassel */}
              <rect x="38" y="124" width="44" height="7" rx="3" fill="#B89B6A" />
              <line x1="60" y1="131" x2="60" y2="146" stroke="#E8CE99" strokeWidth="2" />
              <circle cx="60" cy="149" r="3.5" fill="#F3DFB8" />
            </svg>

            {released && (
              <div className="lantern-trail" aria-hidden="true">
                {TRAIL_SPARKS.map((spark, idx) => (
                  <span
                    key={`spark-${idx}`}
                    className="trail-spark"
                    style={{
                      marginLeft: spark.offsetX,
                      width: `${spark.size}px`,
                      height: `${spark.size}px`,
                      animationDelay: spark.delay,
                    }}
                  />
                ))}
              </div>
            )}
          </div>

          {released && (
            <div className="released-wish-banner">
              <p className="released-wish-quote">&ldquo;{submittedWish}&rdquo;</p>
              {submittedName && (
                <p className="released-wish-author">&mdash; {submittedName}</p>
              )}
              <p className="released-thankyou">{weddingData.duaLantern.closingMessage}</p>
            </div>
          )}
        </div>

        {!released ? (
          <form className="lantern-form" onSubmit={handleRelease}>
            <label htmlFor="dua-name-input" className="sr-only">
              Your Name (optional)
            </label>
            <input
              id="dua-name-input"
              type="text"
              className="lantern-input"
              maxLength={MAX_NAME_LENGTH}
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              placeholder="Your name (optional)"
            />
            <label htmlFor="dua-wish-input" className="sr-only">
              Write your dua or wedding wish (optional)
            </label>
            <textarea
              id="dua-wish-input"
              className="lantern-textarea"
              rows={3}
              maxLength={MAX_WISH_LENGTH}
              value={wishInput}
              onChange={(e) => setWishInput(e.target.value)}
              placeholder="Write your dua or heartfelt wish for Irfan & Naziya (optional)..."
            />
            <div className="lantern-form-footer">
              <div className="lantern-meta-bar">
                <span className="lantern-privacy-note">
                  Shared privately with the family
                </span>
                <span className="lantern-char-count">
                  {wishInput.length}/{MAX_WISH_LENGTH}
                </span>
              </div>
              <button type="submit" className="btn-lantern">
                <Sparkles size={18} aria-hidden="true" />
                <span>{weddingData.duaLantern.buttonLabel}</span>
              </button>
            </div>
          </form>
        ) : (
          <div className="lantern-replay-wrap">
            <button type="button" className="btn-lantern-outline" onClick={handleReplay}>
              <RotateCcw size={16} aria-hidden="true" />
              <span>{weddingData.duaLantern.replayLabel}</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
