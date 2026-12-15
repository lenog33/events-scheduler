import { Route, Routes } from 'react-router';

import MainLayout from './layouts/MainLayout.jsx';
import CreateEvent from './pages/CreateEvent.jsx';
import EventDetails from './pages/EventDetails.jsx';
import Home from './pages/Home.jsx';
import NotFound from './pages/NotFound.jsx';
import SignIn from './pages/SignIn.jsx';
import SignUp from './pages/SignUp.jsx';

function App() {
  return (
    <Routes>
      {/* Layout-Route ohne path: Navbar + Footer für alle Seiten, die Seite selbst kommt ins <Outlet /> */}
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="events/:id" element={<EventDetails />} />
        {/* Wird in Issue #19 mit <ProtectedRoute> geschützt */}
        <Route path="events/new" element={<CreateEvent />} />
        <Route path="signup" element={<SignUp />} />
        <Route path="signin" element={<SignIn />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
