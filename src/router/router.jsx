import { createBrowserRouter } from "react-router";
import RootLayout from "../layouts/RootLayout";
import Home from "../pages/Home/Home/Home";
import AuthLayout from "../layouts/AuthLayout";
import Login from "../pages/Home/Auth/Login/Login";
import Register from "../pages/Home/Auth/Login/Register/Register";
import Clubs from "../pages/Clubs/Clubs";
import ClubDetails from "../pages/Clubs/ClubDetails";
import AllClubs from "../pages/Clubs/AllClubs";
import Events from "../pages/Events/Events";
import UpcomingEvents from "../pages/Events/UpcomingEvents";
import EventDetails from "../pages/Events/EventDetails";
import PrivateRoute from "./PrivateRoute";
import DashboardLayout from "../layouts/DashboardLayout";
import Admin from "../pages/Dashboard/Admin/Admin";
import ClubManager from "../pages/Dashboard/Admin/ClubManager";
import Member from "../pages/Dashboard/Admin/Member/Member";
import ErrorPage from "../pages/ErrorPage";
import AdminOverview from "../pages/Dashboard/Admin/AdminOverview";
import ManageUser from "../pages/Dashboard/Admin/ManageUser";
import ManageClubs from "../pages/Dashboard/Admin/ManageClubs";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    element: <ErrorPage />,
    children: [
      {
        index: true,
        Component: Home,
        // loader: () => fetch("/HowItWorks.json"),
        // loader: () => fetch("/latest-simples"),
      },
      {
        path: "clubs",
        element: <Clubs></Clubs>,
      },
      {
        path: "/club-details/:id",
        element: (
          <PrivateRoute>
            <ClubDetails />
          </PrivateRoute>
        ),
      },
      {
        path: "/all-clubs",
        Component: AllClubs,
        loader: () => fetch("http://localhost:3000/simples"),
      },
      {
        path: "/events",
        Component: Events,
      },
      {
        path: "/events",
        Component: UpcomingEvents,
      },
      {
        path: "/events/:id",
        Component: EventDetails,
      },
    ],
  },
  {
    path: "/",
    Component: AuthLayout,
    children: [
      {
        path: "login",
        Component: Login,
      },
      {
        path: "register",
        Component: Register,
      },
    ],
  },
  {
    path: "dashboard",
    element: (
      <PrivateRoute>
        <DashboardLayout></DashboardLayout>
      </PrivateRoute>
    ),
    children: [
      {
        path: "admin",
        element: (
          <Admin>
            <AdminOverview />
          </Admin>
        ),
      },
      {
        path: "manage-users",
        element: <ManageUser />,
      },
      {
        path: "manage-clubs",
        element: <ManageClubs />,
      },
      {
        path: "club-manager",
        Component: ClubManager,
      },
      {
        path: "member",
        Component: Member,
      },
    ],
  },
]);
