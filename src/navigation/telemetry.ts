import { NativeModules } from 'react-native';
type Telemetry = {
  screen(name: string): void;
  recordFailure(operation: string): void;
};
const telemetry = NativeModules.TimoryTelemetry as Telemetry | undefined;
export function trackScreen(routeName: string) {
  telemetry?.screen(routeName);
}
export function reportStartupFailure() {
  telemetry?.recordFailure('journal_initialization_failed');
}
