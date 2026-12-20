import React, { useEffect, useRef } from 'react';
import { Pause, Play, RotateCcw, Film, X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { evaluateTimeline } from '../../utils/threeHelpers';
import './TimelineControls.css';

const PHASES = [
  { t: 0, label: 'Entry' },
  { t: 3, label: 'Side' },
  { t: 6, label: 'Detail' },
  { t: 9, label: 'Back' },
  { t: 12, label: 'Explode' },
  { t: 16, label: 'Assemble' },
  { t: 20, label: 'Hero' },
];

export default function TimelineControls() {
  const {
    timelineEnabled,
    setTimelineEnabled,
    timelinePlaying,
    setTimelinePlaying,
    timelineTime,
    setTimelineTime,
  } = useStore();

  const lastRef = useRef(null);

  useEffect(() => {
    if (!timelineEnabled || !timelinePlaying) {
      lastRef.current = null;
      return;
    }

    let rafId;
    const tick = (now) => {
      if (lastRef.current !== null) {
        const dt = (now - lastRef.current) / 1000;
        setTimelineTime((prev) => {
          const next = prev + dt;
          return next >= 25 ? next - 25 : next;
        });
      }
      lastRef.current = now;
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [timelineEnabled, timelinePlaying, setTimelineTime]);

  const { phaseLabel } = evaluateTimeline(timelineTime);

  if (!timelineEnabled) {
    return (
      <button
        type="button"
        className="timeline-launch-btn glass-panel"
        onClick={() => {
          setTimelineEnabled(true);
          setTimelinePlaying(true);
        }}
        title="Launch 25s 3D Presentation Timeline"
      >
        <Film size={14} />
        <span>25S SEQUENCE</span>
      </button>
    );
  }

  return (
    <div className="timeline-bar glass-panel" role="region" aria-label="25-Second 3D Timeline">
      <div className="timeline-top">
        <div className="timeline-phase">
          <span className="timeline-dot" />
          <span className="font-mono">{phaseLabel}</span>
        </div>
        <div className="timeline-actions">
          <span className="timeline-clock font-mono">
            {timelineTime.toFixed(1)}s / 25.0s
          </span>
          <button
            type="button"
            className="tl-icon-btn"
            onClick={() => setTimelinePlaying((p) => !p)}
            aria-label={timelinePlaying ? 'Pause timeline' : 'Play timeline'}
          >
            {timelinePlaying ? <Pause size={14} /> : <Play size={14} />}
          </button>
          <button
            type="button"
            className="tl-icon-btn"
            onClick={() => setTimelineTime(0)}
            aria-label="Restart timeline"
          >
            <RotateCcw size={14} />
          </button>
          <button
            type="button"
            className="tl-icon-btn"
            onClick={() => {
              setTimelinePlaying(false);
              setTimelineEnabled(false);
            }}
            aria-label="Close timeline"
          >
            <X size={14} />
          </button>
        </div>
      </div>

      <div className="timeline-scrubber-wrap">
        <input
          type="range"
          min={0}
          max={25}
          step={0.05}
          value={timelineTime}
          onChange={(e) => {
            setTimelinePlaying(false);
            setTimelineTime(parseFloat(e.target.value));
          }}
          className="timeline-slider"
          aria-label="Scrub 25-second 3D timeline"
        />
        <div className="timeline-markers">
          {PHASES.map((ph) => (
            <button
              key={ph.t}
              type="button"
              className={`tl-marker ${timelineTime >= ph.t ? 'passed' : ''}`}
              style={{ left: `${(ph.t / 25) * 100}%` }}
              onClick={() => setTimelineTime(ph.t)}
              title={`Jump to ${ph.t}s (${ph.label})`}
            >
              <span>{ph.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
