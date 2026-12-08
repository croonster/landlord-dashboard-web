import { Authenticator } from "@aws-amplify/ui-react";
import "@aws-amplify/ui-react/styles.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router";
import { App } from "./App";
import { configureAuth } from "./auth/amplify";
import "./index.css";
import { store } from "./store";

configureAuth();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Authenticator loginMechanisms={["email"]}>
      {({ signOut }) => (
        <Provider store={store}>
          <BrowserRouter>
            <App onSignOut={signOut} />
          </BrowserRouter>
        </Provider>
      )}
    </Authenticator>
  </StrictMode>,
);
