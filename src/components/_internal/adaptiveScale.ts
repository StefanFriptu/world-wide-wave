export const SCALE_STEPS = [1.5, 1.25, 1.0, 0.75] as const;

// Larger screens get a lower scale instead of a slower frame.
export const MAX_RENDER_PIXELS = 2_600_000;

const SLOW_FPS = 50;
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
  readonly beforeDrop: { readonly step: number; readonly fps: number } | null;
  readonly locked: boolean;
}

export const INITIAL_SCALE_STATE: ScaleState = {
  step: 0,
  slowWindows: 0,
  fastWindows: 0,
  raisesLeft: MAX_RAISES,
  beforeDrop: null,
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

const hasRaised = (state: ScaleState): boolean => state.raisesLeft < MAX_RAISES;

const resetCounters = (state: ScaleState): ScaleState => ({
  ...state,
  slowWindows: 0,
  fastWindows: 0,
});

// Frame cost follows pixel count, so a slow device can go straight to the step
// that should reach FAST_FPS instead of stuttering through each one.
function dropStepFor({ state, fps, maxScale }: ScaleSample): number {
  const currentScale = renderScaleFor(state, maxScale);
  const targetScale = currentScale * Math.sqrt(fps / FAST_FPS);
  const lastStep = SCALE_STEPS.length - 1;
  const nextStep = SCALE_STEPS.findIndex((scale) => scale < currentScale);
  if (nextStep === -1) return state.step;
  // The step below a failed raise is already known to be fast enough
  if (hasRaised(state)) return nextStep;

  const targetStep = SCALE_STEPS.findIndex((scale) => scale <= targetScale);
  return Math.max(nextStep, targetStep === -1 ? lastStep : targetStep);
}

// A drop that does not raise the frame rate means the browser caps it
// (Energy Saver, Low Power Mode), so lower resolution only costs sharpness.
function settleDrop(
  state: ScaleState,
  fps: number,
  beforeDrop: NonNullable<ScaleState['beforeDrop']>
): ScaleState {
  if (fps >= beforeDrop.fps * MIN_DROP_GAIN) {
    return { ...resetCounters(state), beforeDrop: null };
  }
  return {
    ...resetCounters(state),
    step: beforeDrop.step,
    beforeDrop: null,
    locked: true,
  };
}

export interface ScaleSample {
  readonly state: ScaleState;
  readonly fps: number;
  readonly maxScale: number;
}

export function nextScaleState({ state, fps, maxScale }: ScaleSample): ScaleState {
  if (state.beforeDrop !== null) {
    return settleDrop(state, fps, state.beforeDrop);
  }

  if (fps < SLOW_FPS) {
    const slowWindows = state.slowWindows + 1;
    const step = dropStepFor({ state, fps, maxScale });
    const canDrop = !state.locked && step > state.step;
    if (canDrop && slowWindows >= SLOW_WINDOWS_TO_DROP) {
      return {
        ...resetCounters(state),
        step,
        beforeDrop: { step: state.step, fps },
        // One failed raise settles it; retrying would keep pulsing the sharpness
        raisesLeft: hasRaised(state) ? 0 : state.raisesLeft,
      };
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
