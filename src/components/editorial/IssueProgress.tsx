import { View } from 'react-native';
import { T } from '@/components/ui';
import { numberLabel } from '@/features/discover/progress';
import { layout as l, usePalette } from '@/theme';
export function IssueProgress({ position, completed }: { position: number; completed: number[] }) {
  const c = usePalette();
  return (
    <View
      accessible
      accessibilityLabel={'Pair ' + (position + 1) + ' of 3, ' + completed.length + ' completed'}
      style={[l.row, { gap: 8 }]}
    >
      <View style={[l.row, { gap: 4 }]}>
        {[0, 1, 2].map((n) => (
          <View
            key={n}
            style={{
              width: 16,
              height: n === position ? 5 : 2,
              backgroundColor: n === position || completed.includes(n) ? c.ink : c.secondary,
              opacity: n === position || completed.includes(n) ? 1 : 0.4,
            }}
          />
        ))}
      </View>
      <T kind="index">{numberLabel(position + 1)} / 03</T>
    </View>
  );
}
