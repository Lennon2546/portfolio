import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

// StrictMode is left out on purpose: in development it runs every effect
// twice, which creates the GSAP ScrollSmoother twice and makes the page
// height and scroll animations come out wrong.
createRoot(document.getElementById("root")!).render(<App />);
