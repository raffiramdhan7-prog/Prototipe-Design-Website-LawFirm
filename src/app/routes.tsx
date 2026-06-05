import { createBrowserRouter } from "react-router";
import Root from "./Root";
import Home from "./pages/Home";
import About from "./pages/About";
import PracticeAreas from "./pages/PracticeAreas";
import Attorneys from "./pages/Attorneys";
import Publications from "./pages/Publications";
import Contact from "./pages/Contact";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "tentang-kami", Component: About },
      { path: "bidang-keahlian", Component: PracticeAreas },
      { path: "tim-advokat", Component: Attorneys },
      { path: "publikasi", Component: Publications },
      { path: "kontak", Component: Contact },
    ],
  },
]);
