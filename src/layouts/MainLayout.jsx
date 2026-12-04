import { Navbar } from '../components';

/**
 * Main page layout wrapper with header and content area.
 */
export function MainLayout({ children }) {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="main-content">{children}</main>
    </div>
  );
}
