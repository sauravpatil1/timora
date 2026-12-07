import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Button, Label, Card, useStyles } from '../../components/ui';
import type { useBootstrap } from './hooks/useBootstrap';
export function WelcomeScreen({
  stage,
  start,
  finish,
}: ReturnType<typeof useBootstrap>) {
  const styles = useStyles();
  return (
    <View style={[styles.page, styles.fill, local.center]}>
      <Label variant="caption">TIMORY</Label>
      <Label variant="title">
        {stage === 'Welcome'
          ? 'Your life has a story.'
          : stage === 'Error'
          ? 'Your journal couldn’t open.'
          : 'Opening your journal…'}
      </Label>
      {stage === 'Welcome' && (
        <>
          <Label>Dream it. Live it. Remember it.</Label>
          <Card>
            <Label>
              Keep a private timeline, collect experiences you want to try, and
              remember the day you lived them. Your entries stay on this device.
            </Label>
          </Card>
          <Button primary label="Start my timeline" onPress={finish} />
        </>
      )}
      {stage === 'Error' && <Button label="Try again" onPress={start} />}
    </View>
  );
}

const local = StyleSheet.create({ center: { justifyContent: 'center' } });
