import React from "react";
import { Audio, Sequence } from "remotion";

export interface AudioCueSequenceProps {
  /** Audio source (typically staticFile("audio/sfx/...")) */
  src: string;
  /** Composition frame when the SFX should start playing from 0.00s */
  cueFrame: number;
  /** Duration in frames to keep the Sequence mounted (defaults to 90 frames / 1.5s@60fps) */
  durationInFrames?: number;
  /** Volume level (0..1, defaults to 1) */
  volume?: number;
}

/**
 * Wraps <Audio> in <Sequence from={cueFrame}> so Remotion seeks from 0.00s
 * of the SFX clip instead of seeking to `cueFrame` inside a short WAV/MP3.
 */
export const AudioCueSequence: React.FC<AudioCueSequenceProps> = ({
  src,
  cueFrame,
  durationInFrames = 90,
  volume = 1,
}) => {
  return (
    <Sequence from={cueFrame} durationInFrames={durationInFrames}>
      <Audio src={src} volume={volume} />
    </Sequence>
  );
};
