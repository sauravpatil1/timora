import { useEffect, useState } from 'react';
import * as db from '../../../database/repository';
export function useBootstrap() {
  const [stage, setStage] = useState<'Loading' | 'Ready' | 'Welcome' | 'Error'>(
    'Loading',
  );
  async function start() {
    setStage('Loading');
    try {
      await db.initialize();
      setStage((await db.onboarded()) ? 'Ready' : 'Welcome');
    } catch {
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
  return { stage, start, finish };
}
