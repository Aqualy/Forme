import { render, screen } from '@testing-library/react-native';
import Launch from '../src/app/index';
it('introduces the archive by name', async () => {
  await render(<Launch />);
  expect(screen.getByText('forme')).toBeTruthy();
});
