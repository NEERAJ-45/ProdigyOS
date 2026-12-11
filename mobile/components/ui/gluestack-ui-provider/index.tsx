'use client';

import React from 'react';
import { View, type ViewProps } from 'react-native';
import { OverlayProvider } from '@gluestack-ui/core/overlay/creator';
import { ToastProvider } from '@gluestack-ui/core/toast/creator';

export function GluestackUIProvider({
  children,
  style,
}: {
  children?: React.ReactNode;
  style?: ViewProps['style'];
}) {
  return (
    <View style={[{ flex: 1 }, style]}>
      <OverlayProvider>
        <ToastProvider>{children}</ToastProvider>
      </OverlayProvider>
    </View>
  );
}
