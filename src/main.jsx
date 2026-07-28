import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { Toaster } from "react-hot-toast";
import { BrowserRouter } from "react-router";

import App from "./App.jsx";
import { store } from "./app/store";
import "./index.css";

createRoot(
  document.getElementById("root"),
).render(
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <App />

        <Toaster
          position="top-right"
          reverseOrder={false}
          gutter={12}
          toastOptions={{
            duration: 3500,

            style: {
              maxWidth: "420px",
              padding: "14px 16px",
              borderRadius: "12px",
              border: "1px solid #e2e8f0",
              background: "#ffffff",
              color: "#0f172a",
              boxShadow:
                "0 12px 30px rgba(15, 23, 42, 0.12)",
            },

            success: {
              iconTheme: {
                primary: "#16a34a",
                secondary: "#ffffff",
              },
            },

            error: {
              duration: 4500,

              iconTheme: {
                primary: "#dc2626",
                secondary: "#ffffff",
              },
            },

            loading: {
              duration: Infinity,
            },
          }}
        />
      </BrowserRouter>
    </Provider>
  </StrictMode>,
);