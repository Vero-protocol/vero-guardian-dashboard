import { render, screen } from '@testing-library/react';
import Home from '../page';

// Each widget is replaced with a marker so the test only checks how the page mounts them.
// A function declaration, because jest.mock calls are hoisted above the imports.
function mockWidget(name: string) {
  return function MockWidget() {
    return <div data-testid={name} />;
  };
}

jest.mock('gridstack', () => ({ GridStack: { init: () => null } }));
jest.mock('@/context/WalletContext', () => ({
  useWallet: () => ({ isConnected: false, reputation: 0 }),
}));
jest.mock('@/context/RoleContext', () => ({
  useRole: () => ({ role: 'guardian', isLoading: false }),
}));

jest.mock('@/components/AuditSessionTimer', () => mockWidget('AuditSessionTimer'));
jest.mock('@/components/ConnectButton', () => mockWidget('ConnectButton'));
jest.mock('@/components/ContractTimeTraveler', () => mockWidget('ContractTimeTraveler'));
jest.mock('@/components/EventMonitor', () => mockWidget('EventMonitor'));
jest.mock('@/components/FeedbackModal', () => mockWidget('FeedbackModal'));
jest.mock('@/components/ForceSyncButton', () => mockWidget('ForceSyncButton'));
jest.mock('@/components/GasHeatmap', () => mockWidget('GasHeatmap'));
jest.mock('@/components/GlobalStateSearch', () => mockWidget('GlobalStateSearch'));
jest.mock('@/components/LanguageToggle', () => mockWidget('LanguageToggle'));
jest.mock('@/components/leaderboard', () => mockWidget('Leaderboard'));
jest.mock('@/components/NetworkStatus', () => mockWidget('NetworkStatus'));
jest.mock('@/components/ProofViewer', () => ({
  ProofHistoryTable: mockWidget('ProofHistoryTable'),
}));
jest.mock('@/components/PRFeed', () => mockWidget('PRFeed'));
jest.mock('@/components/PushNotificationToggle', () => mockWidget('PushNotificationToggle'));
jest.mock('@/components/security', () => mockWidget('SecurityScannerResults'));
jest.mock('@/components/ContractCallGraph', () => mockWidget('ContractCallGraph'));
jest.mock('@/components/ThemeToggle', () => mockWidget('ThemeToggle'));
jest.mock('@/components/TransactionFeed', () => mockWidget('TransactionFeed'));
jest.mock('@/components/timer', () => mockWidget('SessionTimer'));
jest.mock('@/components/AlertBanner', () => ({ AlertBanner: () => null }));

describe('Home page', () => {
  beforeEach(() => localStorage.clear());

  it.each([
    'PRFeed',
    'SessionTimer',
    'GlobalStateSearch',
    'ContractTimeTraveler',
    'TransactionFeed',
    'SecurityScannerResults',
    'ProofHistoryTable',
  ])('mounts %s exactly once', (name) => {
    render(<Home />);
    expect(screen.getAllByTestId(name)).toHaveLength(1);
  });
});
