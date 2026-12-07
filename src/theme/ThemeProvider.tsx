import React, {
  createContext,
  useContext,
  useMemo,
  useState,
  useRef,
} from 'react';
import { Alert, useWindowDimensions } from 'react-native';
import { themes, screenScale, type ThemeName, type Tokens } from './themes';
import { saveTheme } from '../database/repository';
type Appearance = Tokens & {
  name: ThemeName;
  select: (theme: ThemeName) => Promise<void>;
};
const Context = createContext<Appearance | null>(null);
export function ThemeProvider({
  initial,
  children,
}: {
  initial: ThemeName;
  children: React.ReactNode;
}) {
  const [name, setName] = useState(initial),
    writing = useRef(false);
  const { width, height } = useWindowDimensions(),
    scale = screenScale(width, height);
  const value = useMemo<Appearance>(
    () => ({
      name,
      palette: themes[name],
      size: base => Math.round(base * scale),
      select: async next => {
        if (writing.current || next === name) return;
        writing.current = true;
        try {
          await saveTheme(next);
          setName(next);
        } catch {
          Alert.alert('Could not save theme', 'Try choosing the theme again.');
        } finally {
          writing.current = false;
        }
      },
    }),
    [name, scale],
  );
  return <Context.Provider value={value}>{children}</Context.Provider>;
}
export function useAppearance() {
  const value = useContext(Context);
  if (!value) throw Error('ThemeProvider is required');
  return value;
}
export function useThemedStyles<T>(factory: (tokens: Tokens) => T) {
  const tokens = useAppearance();
  return useMemo(() => factory(tokens), [factory, tokens]);
}
