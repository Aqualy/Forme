import { render, screen, fireEvent } from '@testing-library/react-native';
import Launch from '@/components/Launch';
import { Button, Field } from '@/components/ui';
it('introduces the archive by name', async () => {
  await render(<Launch />);
  expect(screen.getByText('forme')).toBeTruthy();
});
it('prevents a second action while waiting', async () => {
  const fn = jest.fn();
  await render(<Button label="Save" busy onPress={fn} />);
  await fireEvent.press(screen.getByLabelText('Save'));
  expect(fn).not.toHaveBeenCalled();
});
it('associates the label with its field', async () => {
  await render(<Field label="Title" />);
  expect(screen.getByLabelText('Title')).toBeTruthy();
});
