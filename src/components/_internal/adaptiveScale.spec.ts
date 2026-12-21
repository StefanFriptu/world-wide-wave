import { describe, expect, it } from 'bun:test';
import {
  INITIAL_SCALE_STATE,
  MAX_RENDER_PIXELS,
  SCALE_STEPS,
  type ScaleState,
  maxScaleFor,
  nextScaleState,
  renderScaleFor,
} from './adaptiveScale';

const feed = (
  initial: ScaleState,
  fpsWindows: ReadonlyArray<number>,
  maxScale = 1.5
): ScaleState =>
  fpsWindows.reduce((state, fps) => nextScaleState({ state, fps, maxScale }), initial);

describe('maxScaleFor', () => {
  it('should cap at 1.5 on small retina screens', () => {
    expect(maxScaleFor({ cssWidth: 800, cssHeight: 600, dpr: 2 })).toBe(1.5);
  });

  it('should not exceed the device pixel ratio', () => {
    expect(maxScaleFor({ cssWidth: 800, cssHeight: 600, dpr: 1 })).toBe(1);
  });

  it('should keep large screens within the pixel budget', () => {
    const scale = maxScaleFor({ cssWidth: 1728, cssHeight: 1000, dpr: 2 });
    const pixels = 1728 * scale * 1000 * scale;
    expect(pixels).toBeCloseTo(MAX_RENDER_PIXELS, -3);
  });
});

describe('renderScaleFor', () => {
  it('should use the lower of the step scale and the budget scale', () => {
    expect(renderScaleFor(INITIAL_SCALE_STATE, 1.2)).toBe(1.2);
    expect(renderScaleFor({ ...INITIAL_SCALE_STATE, step: 2 }, 1.2)).toBe(1.0);
  });
});

describe('nextScaleState', () => {
  it('should not drop on a single slow window', () => {
    expect(feed(INITIAL_SCALE_STATE, [30]).step).toBe(0);
  });

  it('should drop after two slow windows', () => {
    expect(feed(INITIAL_SCALE_STATE, [45, 45]).step).toBe(1);
  });

  it('should jump straight to the step a very slow device needs', () => {
    expect(feed(INITIAL_SCALE_STATE, [15, 15]).step).toBe(SCALE_STEPS.length - 1);
  });

  it('should skip steps that would not lower a capped render scale', () => {
    const state = feed(INITIAL_SCALE_STATE, [45, 45], 1);
    expect(renderScaleFor(state, 1)).toBe(0.75);
  });

  it('should stay put once the lowest scale is reached', () => {
    const lowest: ScaleState = { ...INITIAL_SCALE_STATE, step: SCALE_STEPS.length - 1 };
    expect(feed(lowest, [20, 20, 20]).step).toBe(SCALE_STEPS.length - 1);
  });

  it('should keep a drop that raises the frame rate', () => {
    const state = feed(INITIAL_SCALE_STATE, [45, 45, 58]);
    expect(state.step).toBe(1);
    expect(state.locked).toBe(false);
  });

  it('should undo a drop and stop dropping when the frame rate is capped', () => {
    const state = feed(INITIAL_SCALE_STATE, [30, 30, 30, 30, 30, 30, 30]);
    expect(state.step).toBe(0);
    expect(state.locked).toBe(true);
  });

  it('should never go below the last step', () => {
    const slowButImproving = [20, 20, 30, 20, 20, 30, 20, 20, 30, 20, 20, 30];
    const state = feed(INITIAL_SCALE_STATE, slowButImproving);
    expect(state.step).toBe(SCALE_STEPS.length - 1);
  });

  it('should step back up after sustained fast frames', () => {
    const dropped = feed(INITIAL_SCALE_STATE, [45, 45, 58]);
    const recovered = feed(dropped, Array.from({ length: 10 }, () => 60));
    expect(recovered.step).toBe(0);
    expect(recovered.raisesLeft).toBe(2);
  });

  it('should settle one step down for good after a failed raise', () => {
    const fast = Array.from({ length: 10 }, () => 60);
    const lowest = feed(INITIAL_SCALE_STATE, [20, 20, 60]);
    const failedRaise = feed(lowest, [...fast, 30, 30, 60]);
    expect(failedRaise.step).toBe(lowest.step);
    expect(feed(failedRaise, [...fast, ...fast]).step).toBe(lowest.step);
  });

  it('should stop raising once raises run out', () => {
    const exhausted: ScaleState = { ...INITIAL_SCALE_STATE, step: 1, raisesLeft: 0 };
    expect(feed(exhausted, Array.from({ length: 20 }, () => 60)).step).toBe(1);
  });
});
