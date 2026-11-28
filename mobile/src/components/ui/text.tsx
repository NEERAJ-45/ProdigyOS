import { Text, type TextProps } from 'react-native';

import { colors, type, type TypeVariant } from '@/theme/tokens';

type AppTextProps = TextProps & {
  variant?: TypeVariant;
  color?: string;
  tabular?: boolean;
  uppercase?: boolean;
};

export function AppText({
  variant = 'body',
  color = colors.text,
  tabular,
  uppercase,
  style,
  ...rest
}: AppTextProps) {
  return (
    <Text
      {...rest}
      style={[
        type[variant],
        { color },
        tabular && { fontVariant: ['tabular-nums'] },
        uppercase && { textTransform: 'uppercase' },
        style,
      ]}
    />
  );
}
