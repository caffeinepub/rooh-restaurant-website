import { Outlet, createRootRoute, createRoute } from "@tanstack/react-router";
import Footer from "./components/layout/Footer";
import Navbar from "./components/layout/Navbar";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import EventsPage from "./pages/EventsPage";
import GalleryPage from "./pages/GalleryPage";
import HomePage from "./pages/HomePage";
import MenusPage from "./pages/MenusPage";
import ReservationsPage from "./pages/ReservationsPage";
import AdminEnquiriesPage from "./pages/admin/AdminEnquiriesPage";
import AdminEventsPage from "./pages/admin/AdminEventsPage";
import AdminGalleryPage from "./pages/admin/AdminGalleryPage";
import AdminMenusPage from "./pages/admin/AdminMenusPage";
import AdminMessagesPage from "./pages/admin/AdminMessagesPage";
import AdminReservationsPage from "./pages/admin/AdminReservationsPage";

// Public layout with Navbar + Footer
function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-rooh-black">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

// Admin layout
function AdminLayout() {
  return (
    <div className="min-h-screen bg-rooh-black">
      <Outlet />
    </div>
  );
}

const rootRoute = createRootRoute();

const publicLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "public",
  component: PublicLayout,
});

const adminLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "admin",
  component: AdminLayout,
});

const homeRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/",
  component: HomePage,
});

const aboutRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/about",
  component: AboutPage,
});

const menusRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/menus",
  component: MenusPage,
});

const reservationsRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/reservations",
  component: ReservationsPage,
});

const eventsRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/events",
  component: EventsPage,
});

const galleryRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/gallery",
  component: GalleryPage,
});

const contactRoute = createRoute({
  getParentRoute: () => publicLayoutRoute,
  path: "/contact",
  component: ContactPage,
});

const adminMenusRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/admin/menus",
  component: AdminMenusPage,
});

const adminEventsRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/admin/events",
  component: AdminEventsPage,
});

const adminGalleryRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/admin/gallery",
  component: AdminGalleryPage,
});

const adminReservationsRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/admin/reservations",
  component: AdminReservationsPage,
});

const adminEnquiriesRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/admin/enquiries",
  component: AdminEnquiriesPage,
});

const adminMessagesRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/admin/messages",
  component: AdminMessagesPage,
});

export const routeTree = rootRoute.addChildren([
  publicLayoutRoute.addChildren([
    homeRoute,
    aboutRoute,
    menusRoute,
    reservationsRoute,
    eventsRoute,
    galleryRoute,
    contactRoute,
  ]),
  adminLayoutRoute.addChildren([
    adminMenusRoute,
    adminEventsRoute,
    adminGalleryRoute,
    adminReservationsRoute,
    adminEnquiriesRoute,
    adminMessagesRoute,
  ]),
]);
