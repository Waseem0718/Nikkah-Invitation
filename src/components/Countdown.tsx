import { useEffect, useState } from 'react';
import { weddingData } from '../data/weddingData';

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isComplete: boolean;
}

function getTimeRemaining(targetIso: string): TimeRemaining {
  const targetMs = new Date(targetIso).getTime();
  const diff = targetMs - Date.now();

  if (Number.isNaN(targetMs) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isComplete: true };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds, isComplete: false };
}

function padTwo(value: number): string {
  return String(value).padStart(2, '0');
}

export function Countdown() {
  const [remaining, setRemaining] = useState<TimeRemaining>(() =>
    getTimeRemaining(weddingData.targetDateIso)
  );

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRemaining(getTimeRemaining(weddingData.targetDateIso));
    }, 1000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <section id="countdown" className="section-container reveal" aria-label="Wedding Countdown">
      <span className="eyebrow">Counting Every Blessed Moment</span>
      <h2 className="section-title">Wedding Countdown</h2>
      <div className="ornament-divider" aria-hidden="true">
        <span className="ornament-diamond" />
      </div>

      <div className="luxury-card countdown-card">
        {remaining.isComplete ? (
          <div className="countdown-celebration">
            <h3>Mubarak! The Blessed Day Has Arrived</h3>
            <p className="section-subtitle">
              May Almighty Allah shower eternal love, peace, and barakah upon{' '}
              {weddingData.groom.name} &amp; {weddingData.bride.name}.
            </p>
          </div>
        ) : (
          <>
            <div className="countdown-grid" role="timer" aria-live="off">
              <div className="countdown-box">
                <span className="countdown-value">{remaining.days}</span>
                <span className="countdown-label">Days</span>
              </div>
              <div className="countdown-box">
                <span className="countdown-value">{padTwo(remaining.hours)}</span>
                <span className="countdown-label">Hours</span>
              </div>
              <div className="countdown-box">
                <span className="countdown-value">{padTwo(remaining.minutes)}</span>
                <span className="countdown-label">Minutes</span>
              </div>
              <div className="countdown-box">
                <span className="countdown-value">{padTwo(remaining.seconds)}</span>
                <span className="countdown-label">Seconds</span>
              </div>
            </div>

            <p className="countdown-note">
              Until the Nikkah of {weddingData.groom.shortName} &amp; {weddingData.bride.shortName}{' '}
              on {weddingData.displayDay}, {weddingData.displayDate}
            </p>
          </>
        )}
      </div>
    </section>
  );
}
