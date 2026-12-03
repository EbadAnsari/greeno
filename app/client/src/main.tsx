import { productCollection } from "@stores/client";
import "leaflet/dist/leaflet.css";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import { INDIVIDUAL_PRODUCTS } from "./data/mockData";
import "./index.css";

productCollection.addDocs(INDIVIDUAL_PRODUCTS);

// 1-6 user
// me - 7 admin
// 8 - 9 delivery

createRoot(document.getElementById("root")!).render(<App />);
