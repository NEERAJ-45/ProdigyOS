import type { ReactNode } from 'react';
import { StyleSheet } from 'react-native';
import Animated, { FadeIn, FadeInDown, useReducedMotion } from 'react-native-reanimated';

export function FadeInSection({
  children,
  index = 0,
  style,
}: {
  children: ReactNode;
  index?: number;
  style?: object;
}) {
  const reduced = useReducedMotion();
  const entering = reduced
    ? FadeIn.duration(200).delay(index * 60)
    : FadeInDown.duration(300).delay(index * 100);

  return (
    <Animated.View entering={entering} style={[styles.wrap, style]}>
      {children}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrap: { width: '100%' },
});
