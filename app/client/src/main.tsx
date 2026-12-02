import "leaflet/dist/leaflet.css";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import "./index.css";

// 1-6 user
// me - 7 admin
// 8 - 9 delivery

createRoot(document.getElementById("root")!).render(<App />);
