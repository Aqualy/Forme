import { Text, View } from 'react-native';
import { Button, Hit, T } from '@/components/ui';
import { layout as l, usePalette } from '@/theme';
import { starLabel, stepRating, tapStar } from '@/features/encounters/diary';

// Symbol fonts on Android have no filled star, so the fill is drawn by clipping a solid glyph.
function Star({ rating, star, size }: { rating: number | null; star: number; size: number }) {
  const c = usePalette(),
    filled = Math.max(0, Math.min(2, (rating ?? 0) - (star - 1) * 2)) / 2;
  const glyph = {
    fontSize: size,
    lineHeight: size * 1.25,
    width: size * 1.1,
    textAlign: 'center',
    includeFontPadding: false,
  } as const;
  return (
    <View>
      <Text allowFontScaling={false} style={[glyph, { color: rating ? c.accent : c.secondary }]}>
        ☆
      </Text>
      <View style={{ position: 'absolute', overflow: 'hidden', width: size * 1.1 * filled }}>
        <Text allowFontScaling={false} style={[glyph, { color: c.accent }]}>
          ★
        </Text>
      </View>
    </View>
  );
}
export function Stars({ rating, size = 16 }: { rating: number | null; size?: number }) {
  if (!rating) return null;
  return (
    <View accessible accessibilityLabel={starLabel(rating)} style={[l.row, { gap: 0 }]}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} rating={rating} star={n} size={size} />
      ))}
      <T kind="meta" tone="secondary" style={{ marginLeft: 6 }}>
        {rating / 2}
      </T>
    </View>
  );
}
export function RatingInput({
  value,
  onChange,
  disabled,
}: {
  value: number | null;
  onChange: (rating: number | null) => void;
  disabled?: boolean;
}) {
  return (
    <View style={l.group}>
      <View
        accessible
        accessibilityRole="adjustable"
        accessibilityLabel="Rating"
        accessibilityValue={{ text: starLabel(value) }}
        accessibilityState={{ disabled }}
        accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
        onAccessibilityAction={(e) =>
          onChange(stepRating(value, e.nativeEvent.actionName === 'increment' ? 1 : -1))
        }
        style={[l.row, { gap: 0, justifyContent: 'center' }]}
      >
        {[1, 2, 3, 4, 5].map((n) => (
          <Hit
            key={n}
            testID={'star-' + n}
            label={n + (n === 1 ? ' star' : ' stars')}
            disabled={disabled}
            onPress={() => onChange(tapStar(value, n))}
            style={{ width: 56 }}
          >
            <Star rating={value} star={n} size={34} />
          </Hit>
        ))}
      </View>
      <View style={l.between}>
        <T kind="meta" tone="secondary" style={l.fill}>
          {value ? starLabel(value) : 'Optional. Tap a star again for a half.'}
        </T>
        {value ? (
          <Button compact mode="text" label="Clear rating" onPress={() => onChange(null)} />
        ) : null}
      </View>
    </View>
  );
}
