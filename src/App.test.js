import { render, screen } from '@testing-library/react';
import SyncMasterPublishToPanel from './Components/SyncMasterPublishToPanel/SyncMasterPublishToPanel';

test('renders the publish panel', () => {
  render(<SyncMasterPublishToPanel />);

  expect(screen.getAllByText(/publish to server/i).length).toBeGreaterThan(0);
  expect(screen.getByText(/select a target/i)).toBeInTheDocument();
});
