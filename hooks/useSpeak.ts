import { useCallback, useRef, useState } from 'react';
import { Alert } from 'react-native';

const TTS_FALLBACK_TEXT = '';

export function useSpeak() {
  const [speaking, setSpeaking] = useState(false);
  const utterRef = useRef<SpeechSynthesisUtterance | null>(null);

  const supported =
    typeof window !== 'undefined' && 'speechSynthesis' in window;

  const stop = useCallback(() => {
    if (supported) {
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
  }, [supported]);

  const speak = useCallback(
    (text: string) => {
      if (!supported) {
        Alert.alert('Boli', text);
        return;
      }
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text || TTS_FALLBACK_TEXT);
      u.lang = 'hi-IN';
      u.rate = 0.85;
      u.pitch = 1;
      u.onend = () => setSpeaking(false);
      u.onerror = () => setSpeaking(false);
      utterRef.current = u;
      setSpeaking(true);
      window.speechSynthesis.speak(u);
    },
    [supported]
  );

  return { speak, stop, speaking, supported };
}
