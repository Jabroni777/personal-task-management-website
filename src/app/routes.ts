import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Dashboard } from "./components/Dashboard";
import { Tasks } from "./components/Tasks";
import { Goals } from "./components/Goals";
import { Affirmations } from "./components/Affirmations";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Dashboard },
      { path: "tasks", Component: Tasks },
      { path: "goals", Component: Goals },
      { path: "affirmations", Component: Affirmations },
    ],
  },
]);
