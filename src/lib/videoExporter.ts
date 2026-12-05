import { VectorProject, VideoSettings } from '../types/drawing';
import {
  buildTimeline,
  getCanvasDimensions,
  preloadBackgroundImage,
  renderDrawingFrame,
} from './drawingEngine';

export interface ExportVideoResult {
  blob: Blob;
  url: string;
  fileName: string;
  mimeType: string;
  durationSec: number;
}

class ProceduralDrawingAudio {
  private ctx: AudioContext | null = null;
  private dest: MediaStreamAudioDestinationNode | null = null;
  private scratchGain: GainNode | null = null;
  private scratchSource: AudioBufferSourceNode | null = null;

  constructor(private enabled: boolean) {
    if (!enabled || typeof window === 'undefined') return;
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume().catch(() => {});
      }
      this.dest = this.ctx.createMediaStreamDestination();

      // Create soft filtered paper-pencil noise loop
      const bufferSize = this.ctx.sampleRate * 2;
      const noiseBuf = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = noiseBuf.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * 0.35;
      }

      const src = this.ctx.createBufferSource();
      src.buffer = noiseBuf;
      src.loop = true;

      const bandpass = this.ctx.createBiquadFilter();
      bandpass.type = 'bandpass';
      bandpass.frequency.value = 1850;
      bandpass.Q.value = 1.6;

      const gain = this.ctx.createGain();
      gain.gain.value = 0;

      src.connect(bandpass);
      bandpass.connect(gain);
      gain.connect(this.dest);
      src.start();

      this.scratchSource = src;
      this.scratchGain = gain;
    } catch {
      this.ctx = null;
      this.dest = null;
    }
  }

  getStream(): MediaStream | null {
    return this.dest ? this.dest.stream : null;
  }

  setDrawingActive(active: boolean) {
    if (!this.enabled || !this.ctx || !this.scratchGain) return;
    const now = this.ctx.currentTime;
    this.scratchGain.gain.setTargetAtTime(active ? 0.045 : 0, now, 0.04);
  }

  playStepChime(stepIdx: number) {
    if (!this.enabled || !this.ctx || !this.dest) return;
    const notes = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
    const freq = notes[stepIdx % notes.length];
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.14, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.38);

    osc.connect(gain);
    gain.connect(this.dest);
    osc.start(now);
    osc.stop(now + 0.4);
  }

  close() {
    try {
      this.scratchSource?.stop();
      this.ctx?.close();
    } catch {
      // ignore cleanup errors
    }
  }
}

function pickSupportedVideoMime(preferAlpha: boolean): { mimeType: string; ext: string } {
  // WebM VP9/VP8 preserves alpha transparency; MP4 H.264 flattens alpha to black.
  const webmCandidates = [
    { mimeType: 'video/webm;codecs=vp9,opus', ext: 'webm' },
    { mimeType: 'video/webm;codecs=vp9', ext: 'webm' },
    { mimeType: 'video/webm;codecs=vp8,opus', ext: 'webm' },
    { mimeType: 'video/webm', ext: 'webm' },
  ];
  const mp4Candidates = [
    { mimeType: 'video/mp4;codecs=avc1.64002A,mp4a.40.2', ext: 'mp4' },
    { mimeType: 'video/mp4;codecs=avc1.42E02A,mp4a.40.2', ext: 'mp4' },
    { mimeType: 'video/mp4', ext: 'mp4' },
  ];
  const candidates = preferAlpha
    ? [...webmCandidates, ...mp4Candidates]
    : [...mp4Candidates, ...webmCandidates];

  for (const c of candidates) {
    if (typeof MediaRecorder !== 'undefined' && MediaRecorder.isTypeSupported(c.mimeType)) {
      return c;
    }
  }
  return { mimeType: 'video/webm', ext: 'webm' };
}

/**
 * Renders the full step-by-step pattern drawing tutorial to a crisp video file
 * using an offscreen full-resolution HTML5 Canvas + MediaRecorder + Web Audio FX.
 */
export async function exportDrawingVideo(
  project: VectorProject,
  settings: VideoSettings,
  onProgress: (pct: number) => void,
  signal?: AbortSignal
): Promise<ExportVideoResult> {
  const { width, height } = getCanvasDimensions(settings.aspectRatio);
  const timeline = buildTimeline(project, settings);
  const totalSec = timeline.totalDurationSec;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Could not initialize video rendering canvas.');
  }

  const audioEngine = new ProceduralDrawingAudio(settings.enableSoundFx);

  // Use manual requestFrame() capture when supported so frames are pushed ONLY after a complete
  // paint at an exact locked 30 FPS cadence — eliminating mid-render grabs and VFR stutter!
  const testStream = canvas.captureStream(0);
  const rawVideoTrack = testStream.getVideoTracks()[0] as
    | (MediaStreamTrack & { requestFrame?: () => void })
    | undefined;
  const supportsManualFrame = typeof rawVideoTrack?.requestFrame === 'function';
  let videoStream = testStream;
  let videoTrack = rawVideoTrack;

  if (!supportsManualFrame) {
    testStream.getTracks().forEach((t) => t.stop());
    videoStream = canvas.captureStream(30);
    videoTrack = videoStream.getVideoTracks()[0] as
      | (MediaStreamTrack & { requestFrame?: () => void })
      | undefined;
  }

  const audioStream = audioEngine.getStream();
  const combinedStream = new MediaStream();
  videoStream.getVideoTracks().forEach((t) => combinedStream.addTrack(t));
  if (audioStream) {
    audioStream.getAudioTracks().forEach((t) => combinedStream.addTrack(t));
  }

  const { mimeType, ext } = pickSupportedVideoMime(settings.paperTheme === 'transparent');
  const chunks: BlobPart[] = [];

  if (typeof MediaRecorder === 'undefined') {
    audioEngine.close();
    combinedStream.getTracks().forEach((t) => t.stop());
    throw new Error('Video recording is not supported in this browser.');
  }

  const recorderOptions: MediaRecorderOptions =
    typeof MediaRecorder.isTypeSupported === 'function' &&
    MediaRecorder.isTypeSupported(mimeType)
      ? { mimeType, videoBitsPerSecond: 8_000_000 }
      : { videoBitsPerSecond: 8_000_000 };

  const recorder = new MediaRecorder(combinedStream, recorderOptions);

  recorder.ondataavailable = (ev) => {
    if (ev.data && ev.data.size > 0) {
      chunks.push(ev.data);
    }
  };

  const stoppedPromise = new Promise<Blob>((resolve, reject) => {
    recorder.onstop = () => {
      resolve(new Blob(chunks, { type: mimeType }));
    };
    recorder.onerror = (ev) => {
      reject(new Error(`Video recorder error: ${String(ev)}`));
    };
  });

  if (settings.paperTheme === 'image' && settings.customBgImageUrl) {
    try {
      await preloadBackgroundImage(settings.customBgImageUrl);
    } catch {
      // Fallback gracefully if image cannot decode
    }
  }

  // Render exact first frame before starting recorder so frame 0 is crisp and complete
  renderDrawingFrame(ctx, width, height, project, settings, 0, {
    precomputedTimeline: timeline,
  });
  if (supportsManualFrame) {
    videoTrack?.requestFrame?.();
  }
  // No artificial timeslice fragmentation — produces clean, smooth GOPs and container timestamps
  recorder.start();

  const FPS = 30;
  const FRAME_MS = 1000 / FPS;
  const startMs = performance.now();
  let lastChimedStep = -1;
  let lastPushedFrame = -1;

  try {
    await new Promise<void>((resolve, reject) => {
      let rafId = 0;
      let finishTimer: number | null = null;
      let done = false;

      const onAbort = () => {
        done = true;
        cancelAnimationFrame(rafId);
        if (finishTimer !== null) window.clearTimeout(finishTimer);
        reject(new Error('Video export cancelled.'));
      };
      signal?.addEventListener('abort', onAbort, { once: true });

      const tick = () => {
        if (done || signal?.aborted) return;

        const now = performance.now();
        const elapsedMs = Math.max(0, now - startMs);
        const elapsedSec = elapsedMs / 1000;
        const targetFrameIdx = Math.floor(elapsedMs / FRAME_MS);

        if (elapsedSec >= totalSec) {
          done = true;
          renderDrawingFrame(ctx, width, height, project, settings, totalSec, {
            precomputedTimeline: timeline,
          });
          if (supportsManualFrame) {
            videoTrack?.requestFrame?.();
          }
          audioEngine.setDrawingActive(false);
          onProgress(99);
          finishTimer = window.setTimeout(() => {
            if (supportsManualFrame) {
              videoTrack?.requestFrame?.();
            }
            resolve();
          }, 120);
          return;
        }

        // VSync-aligned 30fps gate: paint & push exactly once per 33.33ms frame slot
        if (targetFrameIdx > lastPushedFrame) {
          lastPushedFrame = targetFrameIdx;
          const state = renderDrawingFrame(ctx, width, height, project, settings, elapsedSec, {
            precomputedTimeline: timeline,
          });
          if (supportsManualFrame) {
            videoTrack?.requestFrame?.();
          }

          audioEngine.setDrawingActive(state.isPencilActive);
          if (state.phase === 'hold' && state.activeStepIndex > lastChimedStep) {
            lastChimedStep = state.activeStepIndex;
            audioEngine.playStepChime(state.activeStepIndex);
          } else if (state.phase === 'color-reveal' && lastChimedStep < project.steps.length) {
            lastChimedStep = project.steps.length;
            audioEngine.playStepChime(project.steps.length);
          }

          const pct = Math.min(99, Math.round((elapsedSec / totalSec) * 100));
          onProgress(pct);
        }

        rafId = requestAnimationFrame(tick);
      };

      rafId = requestAnimationFrame(tick);
    });
  } finally {
    if (recorder.state !== 'inactive') {
      recorder.stop();
    }
    combinedStream.getTracks().forEach((t) => t.stop());
    audioEngine.close();
  }

  const blob = await stoppedPromise;
  onProgress(100);

  const safeSlug = project.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '') || 'drawing-video';
  const fileName = `${safeSlug}-pattern-tutorial.${ext}`;
  const url = URL.createObjectURL(blob);

  return {
    blob,
    url,
    fileName,
    mimeType,
    durationSec: totalSec,
  };
}
