import { AppHeader } from '../../components/AppHeader';
import { useThemedStyles } from '../../theme/ThemeProvider';
import type { Tokens } from '../../theme/themes';
import React, { useState } from 'react';
import {
  Keyboard,
  Modal,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, Label, usePalette, useStyles } from '../../components/ui';
import { JournalMap } from '../../components/map/JournalMap';

import { parsePoint, initialMapCenter } from '../../utils/coordinates';
import type { PhotoLocation } from '../../database/repository';

export function LocationPicker({
  value,
  change,
}: {
  value: PhotoLocation | null;
  change: (p: PhotoLocation | null) => void;
}) {
  const styles = useStyles();
  const local = useThemedStyles(makeLocal);
  const [visible, show] = useState(false);
  return (
    <View style={local.form}>
      <Label variant="caption">MAP LOCATION</Label>
      {value && (
        <Label>
          {value.latitude.toFixed(6)}, {value.longitude.toFixed(6)}
        </Label>
      )}
      <View style={styles.row}>
        <Button
          label={value ? 'Change map pin' : 'Choose on map'}
          onPress={() => show(true)}
        />
        {value && <Button label="Remove pin" onPress={() => change(null)} />}
      </View>
      {visible && (
        <Picker
          value={value}
          close={() => show(false)}
          save={p => {
            change(p);
            show(false);
          }}
        />
      )}
    </View>
  );
}
function Picker({
  value,
  close,
  save,
}: {
  value: PhotoLocation | null;
  close: () => void;
  save: (p: PhotoLocation) => void;
}) {
  const styles = useStyles();
  const palette = usePalette();
  const local = useThemedStyles(makeLocal);
  const [lat, setLat] = useState(String(value?.latitude ?? '')),
    [lon, setLon] = useState(String(value?.longitude ?? '')),
    [center, focus] = useState(value ?? initialMapCenter),
    [error, report] = useState(''),
    [scroll, enableScroll] = useState(true);
  const [mapRevision, recenter] = useState(0);
  const point = parsePoint(lat, lon);
  function applyPoint(action: (p: PhotoLocation) => void) {
    Keyboard.dismiss();
    if (point) {
      report('');
      action(point);
    } else
      report(
        'Enter a latitude from −90 to 90 and a longitude from −180 to 180.',
      );
  }
  return (
    <Modal animationType="slide" onRequestClose={close}>
      <SafeAreaView style={local.paper}>
        <AppHeader title="Choose a location" back={close} />
        <ScrollView
          keyboardShouldPersistTaps="handled"
          scrollEnabled={scroll}
          contentContainerStyle={styles.page}
        >
          <Label>Tap the map or enter coordinates.</Label>
          <View
            style={local.map}
            onTouchStart={() => enableScroll(false)}
            onTouchEnd={() => enableScroll(true)}
            onTouchCancel={() => enableScroll(true)}
          >
            <JournalMap
              key={mapRevision}
              center={center}
              pins={
                point
                  ? [{ ...point, id: 'draft', label: 'Selected location' }]
                  : []
              }
              onPick={p => {
                setLat(p.latitude.toFixed(6));
                setLon(p.longitude.toFixed(6));
                report('');
              }}
            />
          </View>
          <View style={local.fields}>
            {(
              [
                ['Latitude', lat, setLat],
                ['Longitude', lon, setLon],
              ] as const
            ).map(([label, text, set]) => (
              <View style={styles.fill} key={label}>
                <Label variant="caption">{label.toUpperCase()}</Label>
                <TextInput
                  accessibilityLabel={label}
                  autoCorrect={false}
                  autoCapitalize="none"
                  placeholder={
                    label === 'Latitude' ? '−90 to 90' : '−180 to 180'
                  }
                  placeholderTextColor={palette.muted}
                  value={text}
                  onChangeText={v => {
                    set(v);
                    report('');
                  }}
                  style={styles.field}
                />
              </View>
            ))}
          </View>
          {!!error && <Label>{error}</Label>}
          <Button
            label="Show coordinates on map"
            onPress={() =>
              applyPoint(p => {
                focus(p);
                recenter(n => n + 1);
              })
            }
          />
          <Button
            primary
            label="Use this location"
            onPress={() => applyPoint(save)}
          />
          <Button label="Cancel" onPress={close} />
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
}
const makeLocal = ({ palette, size }: Tokens) =>
  StyleSheet.create({
    form: { gap: size(8) },
    paper: { flex: 1, backgroundColor: palette.bg },
    map: { height: size(280), overflow: 'hidden' },
    fields: { flexDirection: 'row', gap: size(16) },
  });
