import type { GuideWithVisual } from "./types";

const W = 430;
const H = 204;

function inBounds(x: number, y: number, pad = 20): boolean {
  return (
    Number.isFinite(x) &&
    Number.isFinite(y) &&
    x >= -pad &&
    x <= W + pad &&
    y >= -pad &&
    y <= H + pad
  );
}

export function validateVisualSpec(guide: GuideWithVisual): string[] {
  const errors: string[] = [];
  const prefix = `[${guide.slug}]`;

  if (guide.controls.length < 2) {
    errors.push(`${prefix} controls must have at least 2 entries`);
  }
  if (guide.controls.length !== guide.notes.length) {
    errors.push(`${prefix} controls (${guide.controls.length}) and notes (${guide.notes.length}) must match`);
  }
  if (guide.controls.some((c) => !c.trim()) || guide.notes.some((n) => !n.trim())) {
    errors.push(`${prefix} controls and notes must be non-empty`);
  }

  const v = guide.visual;
  if (!v) return errors;

  switch (v.kind) {
    case "timeline": {
      if (v.events.length !== guide.controls.length) {
        errors.push(`${prefix} timeline events (${v.events.length}) must match controls (${guide.controls.length})`);
      }
      if (v.events.length < 2 || v.events.length > 6) {
        errors.push(`${prefix} timeline events must have 2..6 items`);
      }
      for (const ev of v.events) {
        if (!ev.date.trim() || !ev.title.trim()) {
          errors.push(`${prefix} timeline event requires non-empty date and title`);
        }
      }
      break;
    }
    case "process": {
      if (v.steps.length !== guide.controls.length) {
        errors.push(`${prefix} process steps (${v.steps.length}) must match controls (${guide.controls.length})`);
      }
      if (v.steps.length < 2 || v.steps.length > 5) {
        errors.push(`${prefix} process steps must have 2..5 items`);
      }
      for (const st of v.steps) {
        if (!st.label.trim()) errors.push(`${prefix} process step requires non-empty label`);
      }
      break;
    }
    case "comparison": {
      if (v.states.length !== guide.controls.length) {
        errors.push(`${prefix} comparison states (${v.states.length}) must match controls (${guide.controls.length})`);
      }
      for (const s of v.states) {
        if (!s.leftTitle.trim() || !s.rightTitle.trim()) {
          errors.push(`${prefix} comparison state requires leftTitle and rightTitle`);
        }
        if (s.leftPoints.length > 3 || s.rightPoints.length > 3) {
          errors.push(`${prefix} comparison supports up to 3 points per column`);
        }
      }
      break;
    }
    case "cause-effect": {
      if (v.states.length !== guide.controls.length) {
        errors.push(`${prefix} cause-effect states (${v.states.length}) must match controls (${guide.controls.length})`);
      }
      for (const s of v.states) {
        if (!s.cause.trim() || !s.bridge.trim() || !s.effect.trim()) {
          errors.push(`${prefix} cause-effect state requires cause, bridge, and effect`);
        }
      }
      break;
    }
    case "astronomy": {
      if (v.states.length !== guide.controls.length) {
        errors.push(`${prefix} astronomy states (${v.states.length}) must match controls (${guide.controls.length})`);
      }
      for (const s of v.states) {
        for (const b of s.bodies) {
          if (!inBounds(b.x, b.y) || !Number.isFinite(b.r) || b.r <= 0) {
            errors.push(`${prefix} astronomy body out of bounds or invalid radius`);
          }
        }
      }
      break;
    }
    case "geography": {
      if (v.states.length !== guide.controls.length) {
        errors.push(`${prefix} geography states (${v.states.length}) must match controls (${guide.controls.length})`);
      }
      for (const s of v.states) {
        for (const l of s.layers) {
          if (!Number.isFinite(l.y) || !Number.isFinite(l.height) || l.y < 0 || l.height <= 0 || l.y + l.height > H + 2) {
            errors.push(`${prefix} geography layer "${l.label}" out of vertical bounds`);
          }
        }
        for (const m of s.markers ?? []) {
          if (!inBounds(m.x, m.y, 0)) {
            errors.push(`${prefix} geography marker "${m.label}" out of bounds`);
          }
        }
      }
      break;
    }
    case "labelled-diagram": {
      if (v.callouts.length !== guide.controls.length) {
        errors.push(`${prefix} labelled-diagram callouts (${v.callouts.length}) must match controls (${guide.controls.length})`);
      }
      for (const c of v.callouts) {
        if (!inBounds(c.x, c.y, 0) || !inBounds(c.labelX, c.labelY, 0)) {
          errors.push(`${prefix} callout "${c.label}" out of canvas bounds`);
        }
      }
      break;
    }
    case "chart": {
      if (v.states.length !== guide.controls.length) {
        errors.push(`${prefix} chart states (${v.states.length}) must match controls (${guide.controls.length})`);
      }
      for (const s of v.states) {
        if (s.data.length === 0 || s.data.length > 6) {
          errors.push(`${prefix} chart state must have 1..6 data points`);
        }
        for (const d of s.data) {
          if (!d.label.trim() || !Number.isFinite(d.value)) {
            errors.push(`${prefix} chart datum "${d.label}" has invalid value or empty label`);
          }
        }
      }
      break;
    }
  }

  return errors;
}
