import { useSyncExternalStore } from 'react';
import { isOn, subscribe } from '../lib/piano';

/* Vrai quand le visiteur a activé le son. */
export const useSound = () => useSyncExternalStore(subscribe, isOn, () => false);
