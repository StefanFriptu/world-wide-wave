export const SCALE_STEPS = [1.5, 1.25, 1.0, 0.75] as const;

// ~14 ms per frame on an Apple-silicon GPU at this size; larger screens get a
// lower scale instead of a slower frame.
export const MAX_RENDER_PIXELS = 2_600_000;

const SLOW_FPS = 40;
const FAST_FPS = 55;
const SLOW_WINDOWS_TO_DROP = 2;
const FAST_WINDOWS_TO_RAISE = 10;
const MIN_DROP_GAIN = 1.15;
const MAX_RAISES = 3;

export interface ScaleState {
  readonly step: number;
  readonly slowWindows: number;
  readonly fastWindows: number;
  readonly raisesLeft: number;
  readonly fpsBeforeDrop: number | null;
  readonly locked: boolean;
}

export const INITIAL_SCALE_STATE: ScaleState = {
  step: 0,
  slowWindows: 0,
  fastWindows: 0,
  raisesLeft: MAX_RAISES,
  fpsBeforeDrop: null,
  locked: false,
};

export function maxScaleFor({
  cssWidth,
  cssHeight,
  dpr,
}: {
  readonly cssWidth: number;
  readonly cssHeight: number;
  readonly dpr: number;
}): number {
  const budgetScale = Math.sqrt(MAX_RENDER_PIXELS / Math.max(1, cssWidth * cssHeight));
  return Math.min(dpr, SCALE_STEPS[0], budgetScale);
}

export function renderScaleFor(state: ScaleState, maxScale: number): number {
  const stepScale = SCALE_STEPS.at(state.step) ?? SCALE_STEPS[0];
  return Math.min(stepScale, maxScale);
}

const resetCounters = (state: ScaleState): ScaleState => ({
  ...state,
  slowWindows: 0,
  fastWindows: 0,
});

// A drop that does not raise the frame rate means the browser caps it
// (Energy Saver, Low Power Mode), so lower resolution only costs sharpness.
function settleDrop(state: ScaleState, fps: number, fpsBeforeDrop: number): ScaleState {
  if (fps >= fpsBeforeDrop * MIN_DROP_GAIN) {
    return { ...resetCounters(state), fpsBeforeDrop: null };
  }
  return {
    ...resetCounters(state),
    step: Math.max(0, state.step - 1),
    fpsBeforeDrop: null,
    locked: true,
  };
}

export function nextScaleState(state: ScaleState, fps: number): ScaleState {
  if (state.fpsBeforeDrop !== null) {
    return settleDrop(state, fps, state.fpsBeforeDrop);
  }

  if (fps < SLOW_FPS) {
    const slowWindows = state.slowWindows + 1;
    const canDrop = !state.locked && state.step < SCALE_STEPS.length - 1;
    if (canDrop && slowWindows >= SLOW_WINDOWS_TO_DROP) {
      return { ...resetCounters(state), step: state.step + 1, fpsBeforeDrop: fps };
    }
    return { ...state, slowWindows, fastWindows: 0 };
  }

  if (fps >= FAST_FPS) {
    const fastWindows = state.fastWindows + 1;
    const canRaise = state.step > 0 && state.raisesLeft > 0;
    if (canRaise && fastWindows >= FAST_WINDOWS_TO_RAISE) {
      return {
        ...resetCounters(state),
        step: state.step - 1,
        raisesLeft: state.raisesLeft - 1,
      };
    }
    return { ...state, fastWindows, slowWindows: 0 };
  }

  return resetCounters(state);
}
