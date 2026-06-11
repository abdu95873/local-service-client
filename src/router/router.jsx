import { createBrowserRouter } from "react-router-dom";
import RootLayout from "../layouts/RootLayout";
import DashboardLayout from "../layouts/DashboardLayout";
import PrivateRoute from "../components/common/PrivateRoute";
import AdminRoute from "../components/common/AdminRoute";

// Pages
import Home from "../pages/Home/Home";
import Services from "../pages/Services/Services";
import ServiceDetail from "../pages/Services/ServiceDetail";
import Providers from "../pages/Providers/Providers";
import ProviderDetail from "../pages/Providers/ProviderDetail";
import Login from "../pages/Auth/Login";
import Register from "../pages/Auth/Register";
import ForgotPassword from "../pages/Auth/ForgotPassword";
import BecomeProvider from "../pages/Provider/BecomeProvider";
import BookingPage from "../pages/Booking/BookingPage";
import PaymentPage from "../pages/Payment/PaymentPage";
import PaymentSuccess from "../pages/Payment/PaymentSuccess";

// Dashboard
import DashboardHome from "../pages/Dashboard/DashboardHome";
import MyBookings from "../pages/Dashboard/MyBookings";
import Profile from "../pages/Dashboard/Profile";
import AdminServices from "../pages/Dashboard/Admin/AdminServices";
import AdminProviders from "../pages/Dashboard/Admin/AdminProviders";
import AdminBookings from "../pages/Dashboard/Admin/AdminBookings";
import AdminPayments from "../pages/Dashboard/Admin/AdminPayments";
import AdminUsers from "../pages/Dashboard/Admin/AdminUsers";
import AdminCategories from "../pages/Dashboard/Admin/AdminCategories";
import ProviderDashboard from "../pages/Dashboard/Provider/ProviderDashboard";
import ProviderBookings from "../pages/Dashboard/Provider/ProviderBookings";

import NotFound from "../pages/NotFound";

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "services", element: <Services /> },
      { path: "services/:id", element: <ServiceDetail /> },
      { path: "providers", element: <Providers /> },
      { path: "providers/:id", element: <ProviderDetail /> },
      { path: "login", element: <Login /> },
      { path: "register", element: <Register /> },
      { path: "forgot-password", element: <ForgotPassword /> },
      {
        path: "become-provider",
        element: <PrivateRoute><BecomeProvider /></PrivateRoute>,
      },
      {
        path: "book/:serviceId",
        element: <PrivateRoute><BookingPage /></PrivateRoute>,
      },
      {
        path: "payment/:bookingId",
        element: <PrivateRoute><PaymentPage /></PrivateRoute>,
      },
      {
        path: "payment/success",
        element: <PrivateRoute><PaymentSuccess /></PrivateRoute>,
      },
    ],
  },
  {
    path: "/dashboard",
    element: <PrivateRoute><DashboardLayout /></PrivateRoute>,
    children: [
      { index: true, element: <DashboardHome /> },
      { path: "bookings", element: <MyBookings /> },
      { path: "profile", element: <Profile /> },
      // Provider
      { path: "provider", element: <ProviderDashboard /> },
      { path: "provider/bookings", element: <ProviderBookings /> },
      // Admin
      { path: "admin/services", element: <AdminRoute><AdminServices /></AdminRoute> },
      { path: "admin/providers", element: <AdminRoute><AdminProviders /></AdminRoute> },
      { path: "admin/bookings", element: <AdminRoute><AdminBookings /></AdminRoute> },
      { path: "admin/payments", element: <AdminRoute><AdminPayments /></AdminRoute> },
      { path: "admin/users", element: <AdminRoute><AdminUsers /></AdminRoute> },
      { path: "admin/categories", element: <AdminRoute><AdminCategories /></AdminRoute> },
    ],
  },
  { path: "*", element: <NotFound /> },
]);

export default router;
