import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import CardContexProvider from "./Contex/CardContexProvider";
import { Auth0Provider } from "@auth0/auth0-react";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <CardContexProvider>
      <BrowserRouter>
        <Auth0Provider
          domain="dev-p63l3phqp0cz3q2p.us.auth0.com"
          clientId="wJkpJZ2tn8HQk07D2o0mWekW5rCEfmQe"
          authorizationParams={{
            redirect_uri: window.location.origin,
          }}
        >
          <App />
        </Auth0Provider>
      </BrowserRouter>
    </CardContexProvider>
  </StrictMode>,
);
