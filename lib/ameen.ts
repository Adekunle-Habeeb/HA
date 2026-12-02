let audio: HTMLAudioElement | null = null;

function speak() {
  const synth = window.speechSynthesis;
  if (!synth) return;
  synth.cancel();

  const voices = synth.getVoices();
  const arabic = voices.find((v) => v.lang.toLowerCase().startsWith("ar"));

  // Use an Arabic voice if the device has one, otherwise say "Ameen" in English
  const u = new SpeechSynthesisUtterance(arabic ? "آمين" : "Ameen");
  if (arabic) {
    u.voice = arabic;
    u.lang = arabic.lang;
  } else {
    u.lang = "en-US";
  }
  u.rate = 0.7;
  u.pitch = 0.9;
  synth.speak(u);
}

export function sayAmeen() {
  if (typeof window === "undefined") return;
  if (!audio) {
    audio = new Audio("/audio/ameen.mp3");
    audio.preload = "auto";
  }
  audio.currentTime = 0;
  // if the file is missing or can't play, fall back to the device voice
  audio.play().catch(speak);
}