'use client';
import { useSyncExternalStore } from 'react';
import { store } from './sound';
const server = { playing: null, snd: 0, mix: 0 };
export const useSound = () => useSyncExternalStore(store.sub, store.get, () => server);
