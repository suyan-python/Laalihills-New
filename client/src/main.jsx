import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { BagProvider } from "./context/BagContext.jsx";
import { ShopUiProvider } from "./context/ShopUiContext.jsx";
import App from "./App.jsx";
import "./styles/index.css";

createRoot(document.getElementById("root")).render(
  <BagProvider>
    <ShopUiProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ShopUiProvider>
  </BagProvider>,
);
