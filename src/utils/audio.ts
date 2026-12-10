// keep one Audio per clip, so pauseAudio stops the clip that is actually playing
const audioClips: { [clip: string]: HTMLAudioElement } = {};

const getAudio = (clip: string) => {
  if (!audioClips[clip]) {
    audioClips[clip] = new Audio(clip);
  }
  return audioClips[clip];
};

export const pauseAudio = (clip: string) => {
  const audioPause = getAudio(clip);
  // pause then reset
  audioPause.pause();
  audioPause.currentTime = 0;
};

export const playAudio = (clip: string) => {
  const audioPlay = getAudio(clip);
  // reset then play (ignore the error when pauseAudio interrupts a clip before it starts)
  audioPlay.currentTime = 0;
  audioPlay.play().catch(() => {});
};
