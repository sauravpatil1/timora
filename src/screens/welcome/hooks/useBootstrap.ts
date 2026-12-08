import { useEffect, useState } from 'react';
import { reportStartupFailure } from '../../../navigation/telemetry';
import * as db from '../../../database/repository';
import type { ThemeName } from '../../../theme/themes';
export function useBootstrap() {
  const [initialTheme, setInitialTheme] = useState<ThemeName>('Apricot');
  const [stage, setStage] = useState<'Loading' | 'Ready' | 'Welcome' | 'Error'>(
    'Loading',
  );
  async function start() {
    setStage('Loading');
    try {
      await db.initialize();
      setInitialTheme(await db.loadTheme());
      setStage((await db.onboarded()) ? 'Ready' : 'Welcome');
    } catch {
      reportStartupFailure();
      setStage('Error');
    }
  }
  useEffect(() => {
    start();
  }, []);
  async function finish() {
    try {
      await db.finishWelcome();
      setStage('Ready');
    } catch {
      setStage('Error');
    }
  }
  return { stage, start, finish, initialTheme };
}
