import { render, screen, fireEvent } from '@testing-library/react-native';
import { byline, ObjectTile } from '@/components/catalogue/Objects';
import { Button } from '@/components/ui';
import { cleveland } from '@/data/adapters/cleveland';

jest.mock('expo-router', () => ({ router: { push: jest.fn() } }));
jest.mock('@/components/catalogue/Image', () => ({ ObjectImage: () => null }));
const page = cleveland({
  id: 143846,
  title: 'Title Page',
  creation_date: '1749',
  accession_number: '1968.257',
  type: 'Print',
  share_license_status: 'CC0',
  creators: [
    { id: 1, description: 'Gabriel Huquier (French, 1695-1772)', role: 'publisher' },
    { id: 1, description: 'Gabriel Huquier (French, 1695-1772)', role: 'etcher' },
  ],
  images: { web: { url: 'https://openaccess-cdn.clevelandart.org/1968.257/1968.257_web.jpg' } },
})!;
it('names a contributor once when they hold several roles', () => {
  expect(page.creators).toHaveLength(2);
  expect(byline(page)).toBe('Gabriel Huquier · 1749');
});
it('opens a tile from its image or caption and keeps the action separate', async () => {
  const open = jest.fn(),
    save = jest.fn();
  await render(
    <ObjectTile design={page} onOpen={open} action={<Button label="Save" onPress={save} />} />,
  );
  await fireEvent.press(screen.getByLabelText('Title Page, Gabriel Huquier · 1749'));
  await fireEvent.press(screen.getByText('Title Page'));
  expect(open).toHaveBeenCalledTimes(2);
  await fireEvent.press(screen.getByLabelText('Save'));
  expect(save).toHaveBeenCalledTimes(1);
  expect(open).toHaveBeenCalledTimes(2);
});
