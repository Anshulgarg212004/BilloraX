
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from 'react-router-dom';

import DashboardLayout from './layouts/DashboardLayout.tsx';
import Dashboard from './pages/Dashboard';

function PlaceholderPage({ title }: { title: string }) {
  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900">
        {title}
      </h1>
      <p className="text-slate-500 mt-2">
        {title} module coming soon.
      </p>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<DashboardLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/customers" element={<PlaceholderPage title="Customers" />} />
          <Route path="/products" element={<PlaceholderPage title="Products" />} />
          <Route path="/invoices" element={<PlaceholderPage title="Invoices" />} />
          <Route path="/settings" element={<PlaceholderPage title="Settings" />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
