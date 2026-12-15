import { Outlet } from 'react-router';
import Navbar from '../components/Navbar.jsx';

function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-base-200">
      <Navbar />

      <main className="container mx-auto flex-1 px-4 py-8">
        {/* Hier rendert React Router die Seite, die zur aktuellen URL passt. */}
        <Outlet />
      </main>

      <footer className="footer footer-center p-4 text-sm text-base-content/60">
        <p>Event Scheduler – Gruppenprojekt</p>
      </footer>
    </div>
  );
}

export default MainLayout;
