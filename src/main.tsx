import { Authenticator } from "@aws-amplify/ui-react";
import "@aws-amplify/ui-react/styles.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router";
import { App } from "./App";
import { configureAuth, isLocalAuth } from "./auth/amplify";
import "./index.css";
import { store } from "./store";

configureAuth();

const app = (onSignOut?: () => void) => (
  <Provider store={store}>
    <BrowserRouter>
      <App onSignOut={onSignOut} />
    </BrowserRouter>
  </Provider>
);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {isLocalAuth ? app() : <Authenticator loginMechanisms={["email"]}>{({ signOut }) => app(signOut)}</Authenticator>}
  </StrictMode>,
);
