import { Flame } from 'lucide-react-native';
import { useCallback, useEffect, useState } from 'react';
import { AccessibilityInfo, Animated, Easing, Pressable } from 'react-native';

import { colors } from '@/theme/tokens';

export function AnimatedFlame({
  size = 22,
  color = colors.purpleText,
  strokeWidth = 1.75,
}: {
  size?: number;
  color?: string;
  strokeWidth?: number;
}) {
  const [pulse] = useState(() => new Animated.Value(0));

  const play = useCallback(() => {
    AccessibilityInfo.isReduceMotionEnabled()
      .then((reduceMotion) => {
        if (reduceMotion) return;
        pulse.stopAnimation();
        pulse.setValue(0);
        Animated.sequence([
          Animated.timing(pulse, {
            toValue: 1,
            duration: 550,
            easing: Easing.out(Easing.sin),
            useNativeDriver: true,
          }),
          Animated.timing(pulse, {
            toValue: 0,
            duration: 650,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: true,
          }),
        ]).start();
      })
      .catch(() => {});
  }, [pulse]);

  useEffect(() => {
    play();
    return () => pulse.stopAnimation();
  }, [play, pulse]);

  return (
    <Pressable onPress={play} hitSlop={8} accessibilityRole="button" accessibilityLabel="Streak flame">
      <Animated.View
        style={{
          opacity: pulse.interpolate({ inputRange: [0, 1], outputRange: [1, 0.7] }),
          transform: [{ scale: pulse.interpolate({ inputRange: [0, 1], outputRange: [1, 1.18] }) }],
        }}
      >
        <Flame size={size} color={color} strokeWidth={strokeWidth} fill={color} />
      </Animated.View>
    </Pressable>
  );
}
