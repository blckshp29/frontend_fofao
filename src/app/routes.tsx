import { createBrowserRouter } from "react-router";
import { Root } from "./pages/Root";
import { Home } from "./pages/Home";
import { Weather } from "./pages/Weather";
import { Financials } from "./pages/Financials";
import { FarmCycle } from "./pages/FarmCycle";
import { Insights } from "./pages/Insights";
import { Profile } from "./pages/Profile";
import { Notifications } from "./pages/Notifications";
import { Login } from "./pages/Login";
import { Signup } from "./pages/Signup";
import { Schedule } from "./pages/Schedule";

export const router = createBrowserRouter([
  {
    path: "/login",
    Component: Login,
  },
  {
    path: "/signup",
    Component: Signup,
  },
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "weather", Component: Weather },
      { path: "financials", Component: Financials },
      { path: "farm-cycle", Component: FarmCycle },
      { path: "insights", Component: Insights },
      { path: "schedule", Component: Schedule },
      { path: "profile", Component: Profile },
      { path: "notifications", Component: Notifications },
    ],
  },
]);
