import { useThemedStyles } from '../../theme/ThemeProvider';
import type { Tokens } from '../../theme/themes';
// Android street-map fallback for builds without a Google Maps SDK key.
import React, { useState } from 'react';
import {
  Image,
  Linking,
  PanResponder,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { project, unproject } from '../../utils/coordinates';
import { PinPrint, type MapProps } from './PinPrint';

export function StreetMap({
  center,
  zoom: initialZoom = 13,
  pins,
  onPin,
  onPick,
}: MapProps) {
  const local = useThemedStyles(makeLocal);
  const [focus, move] = useState(() => project(center)),
    [zoom, setZoom] = useState(initialZoom),
    [drag, setDrag] = useState({ x: 0, y: 0 }),
    [size, resize] = useState({ width: 0, height: 0 });
  const tiles = 2 ** zoom,
    world = 256 * tiles;
  const left = focus.x * world - size.width / 2 - drag.x,
    top = focus.y * world - size.height / 2 - drag.y;
  const gestures = React.useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponder: (_, g) =>
          Math.abs(g.dx) + Math.abs(g.dy) > 5,
        onPanResponderMove: (_, g) => setDrag({ x: g.dx, y: g.dy }),
        onPanResponderRelease: (_, g) => {
          move(
            project(unproject(focus.x - g.dx / world, focus.y - g.dy / world)),
          );
          setDrag({ x: 0, y: 0 });
        },
        onPanResponderTerminate: () => setDrag({ x: 0, y: 0 }),
      }),
    [focus, world],
  );
  const images = [];
  for (
    let x = Math.floor(left / 256);
    x <= Math.floor((left + size.width) / 256);
    x++
  )
    for (
      let y = Math.max(0, Math.floor(top / 256));
      y < Math.min(tiles, Math.ceil((top + size.height) / 256));
      y++
    ) {
      const column = ((x % tiles) + tiles) % tiles;
      images.push(
        <Image
          key={zoom + '/' + x + '/' + y}
          source={{
            uri:
              'https://tile.openstreetmap.org/' +
              zoom +
              '/' +
              column +
              '/' +
              y +
              '.png',
            headers: { 'User-Agent': 'Timora/1.0 (com.timora)' },
          }}
          style={[local.tile, { left: x * 256 - left, top: y * 256 - top }]}
        />,
      );
    }
  return (
    <View
      style={local.frame}
      onLayout={e => resize(e.nativeEvent.layout)}
      {...gestures.panHandlers}
    >
      <Pressable
        accessible={false}
        style={StyleSheet.absoluteFill}
        onPress={e =>
          onPick?.(
            unproject(
              (left + e.nativeEvent.locationX) / world,
              (top + e.nativeEvent.locationY) / world,
            ),
          )
        }
      >
        <View pointerEvents="none" style={StyleSheet.absoluteFill}>
          {size.width > 0 && images}
        </View>
      </Pressable>
      {pins.map(pin => {
        const pos = project(pin),
          dx = pos.x - focus.x,
          x = size.width / 2 + (dx - Math.round(dx)) * world + drag.x,
          y = pos.y * world - top;
        if (x < -65 || x > size.width + 65 || y < 0 || y > size.height + 95)
          return null;
        return (
          <Pressable
            key={pin.id}
            accessibilityRole="button"
            accessibilityLabel={pin.label}
            onPress={() => onPin?.(pin.id)}
            style={[local.marker, { left: x - 64, bottom: size.height - y }]}
          >
            <PinPrint pin={pin} />
          </Pressable>
        );
      })}
      <View style={local.controls}>
        {[1, -1].map(delta => (
          <Pressable
            key={delta}
            accessibilityRole="button"
            accessibilityLabel={delta > 0 ? 'Zoom in' : 'Zoom out'}
            onPress={() => setZoom(v => Math.max(1, Math.min(19, v + delta)))}
            style={local.control}
          >
            <Text style={local.symbol}>{delta > 0 ? '+' : '−'}</Text>
          </Pressable>
        ))}
      </View>
      <Text
        accessibilityRole="link"
        onPress={() =>
          Linking.openURL('https://www.openstreetmap.org/copyright')
        }
        style={local.credit}
      >
        © OpenStreetMap contributors
      </Text>
    </View>
  );
}
const makeLocal = ({ palette, size }: Tokens) =>
  StyleSheet.create({
    frame: { flex: 1, overflow: 'hidden', backgroundColor: palette.soft },
    tile: { width: 256, height: 256, position: 'absolute' },
    marker: { position: 'absolute', width: 128, alignItems: 'center' },
    controls: { position: 'absolute', top: 10, right: 10 },
    control: {
      width: 40,
      height: 40,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: palette.bg,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: palette.rule,
    },
    symbol: { fontSize: size(22), color: palette.ink },
    credit: {
      position: 'absolute',
      bottom: 1,
      right: 1,
      fontSize: size(10),
      backgroundColor: palette.bg,
      color: palette.ink,
    },
  });
