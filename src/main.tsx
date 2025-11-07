import { Canvas } from "@react-three/fiber";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./pages/app.tsx";
import Hud from "./components/hud.tsx";
import "./styles/index.css";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <div id="canvas-container">
        <Canvas style={{ width: "100%", height: "100%", background: "#0a0a0a" }}>
          <App />
        </Canvas>
      </div>
      <Hud />
    </QueryClientProvider>
  </StrictMode>
);
