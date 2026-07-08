import {
  createRootRoute,
  createRoute,
  createRouter,
  RouterProvider,
  Outlet,
} from '@tanstack/react-router';
import Navbar from './components/Navbar';
import LandingPage from './components/LandingPage';
import CreatePlanPage from './components/CreatePlanPage';
import MyPlanPage from './components/MyPlanPage';
import { AuthProvider } from './components/AuthContext';

// 1. Create a root layout route containing the persistent Navbar
const rootRoute = createRootRoute({
  component: () => (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
    </div>
  ),
});

// 2. Define path-specific route handlers
const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: LandingPage,
});

const createPlanRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/create-plan',
  component: CreatePlanPage,
});

const myPlanRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/my-plan',
  component: MyPlanPage,
});

// 3. Chain child paths onto root hierarchy
const routeTree = rootRoute.addChildren([
  indexRoute,
  createPlanRoute,
  myPlanRoute,
]);

// 4. Instantiate final Router controller
const router = createRouter({
  routeTree,
  defaultPreload: 'intent',
});

// 5. Register the route definitions for strict TS compilation
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  );
}
