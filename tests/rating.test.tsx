import { useState } from 'react';
import { render, screen, fireEvent } from '@testing-library/react-native';
import { RatingInput, Stars } from '@/components/catalogue/RatingInput';

function Example() {
  const [value, set] = useState<number | null>(null);
  return <RatingInput value={value} onChange={set} />;
}
it('rates in half stars by tapping, clears, and exposes one adjustable control', async () => {
  await render(<Example />);
  const control = screen.getByLabelText('Rating');
  expect(control.props.accessibilityValue).toEqual({ text: 'Not rated' });
  await fireEvent.press(screen.getByTestId('star-4'));
  expect(control.props.accessibilityValue).toEqual({ text: '4 stars out of 5' });
  await fireEvent.press(screen.getByTestId('star-4'));
  expect(screen.getByText('3.5 stars out of 5')).toBeTruthy();
  await fireEvent(control, 'accessibilityAction', { nativeEvent: { actionName: 'increment' } });
  expect(screen.getByText('4 stars out of 5')).toBeTruthy();
  await fireEvent.press(screen.getByLabelText('Clear rating'));
  expect(screen.getByText('Optional. Tap a star again for a half.')).toBeTruthy();
});
it('shows nothing for an unrated encounter and a spoken label for a rated one', async () => {
  const view = await render(<Stars rating={null} />);
  expect(view.toJSON()).toBeNull();
  await render(<Stars rating={7} />);
  expect(screen.getByLabelText('3.5 stars out of 5')).toBeTruthy();
});
