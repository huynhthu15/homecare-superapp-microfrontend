import { lazy, Suspense } from 'react';
import { NavLink, Route, Routes } from 'react-router-dom';

const AuthRemote = lazy(() => import('auth/App'));
const BookingRemote = lazy(() => import('booking/App'));
const ServicesRemote = lazy(() => import('services/App'));
const ProfileRemote = lazy(() => import('profile/App'));

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/auth', label: 'Auth' },
  { to: '/booking', label: 'Booking' },
  { to: '/services', label: 'Services' },
  { to: '/profile', label: 'Profile' }
];

function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur px-6 py-4 shadow-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-semibold">Homecare Shell</h1>
            <p className="text-sm text-slate-600">Microfrontend shell with React Router and Module Federation</p>
          </div>
          <nav className="flex flex-wrap gap-3 text-sm">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `rounded-full px-4 py-2 transition ${
                    isActive ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-10">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <Suspense fallback={<div className="py-16 text-center text-slate-500">Loading microfrontend...</div>}>
            <Routes>
              <Route
                path="/"
                element={
                  <div className="space-y-4">
                    <h2 className="text-3xl font-semibold">Welcome to the Homecare Shell</h2>
                    <p className="text-slate-600">
                      This shell dynamically loads remote micro frontends for auth, booking, services, and profile.
                    </p>
                  </div>
                }
              />
              <Route path="/auth" element={<AuthRemote />} />
              <Route path="/booking" element={<BookingRemote />} />
              <Route path="/services" element={<ServicesRemote />} />
              <Route path="/profile" element={<ProfileRemote />} />
              <Route
                path="*"
                element={
                  <div className="py-10 text-center text-slate-600">
                    <p>Page not found.</p>
                  </div>
                }
              />
            </Routes>
          </Suspense>
        </div>
      </main>
    </div>
  );
}

export default App;
