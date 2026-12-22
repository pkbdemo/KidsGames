// Things every game shares: the stage, the sound engine and the settings.

import { Sound } from './audio.js';

export const canvas = document.getElementById('stage');
export const ctx = canvas.getContext('2d');
export const sound = new Sound();

const SETTINGS_KEY = 'duckhide.settings.v1';
export const settings = { sfx: true, amb: true, voice: true, limit: 0 };
try { Object.assign(settings, JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}')); } catch { /* ignore */ }
export const saveSettings = () => { try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings)); } catch { /* ignore */ } };
sound.setSfx(settings.sfx);
sound.setAmb(settings.amb);
sound.setVoice(settings.voice);

export function buzz(ms = 18) {
  if (settings.sfx && navigator.vibrate) { try { navigator.vibrate(ms); } catch { /* ignore */ } }
}
