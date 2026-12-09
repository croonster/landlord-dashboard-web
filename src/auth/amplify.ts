import { Amplify } from "aws-amplify";
import { fetchAuthSession } from "aws-amplify/auth";
import { cognitoUserPoolsTokenProvider } from "aws-amplify/auth/cognito";

/**
 * Tokens are kept in memory only, never in localStorage, so a script injected into
 * the page can't read a stored token. The cost: a full page reload asks the user to sign in again.
 */
const memory = new Map<string, string>();
const memoryStorage = {
  setItem: async (k: string, v: string) => void memory.set(k, v),
  getItem: async (k: string) => memory.get(k) ?? null,
  removeItem: async (k: string) => void memory.delete(k),
  clear: async () => memory.clear(),
};

/** "local" talks to an API started with AUTH_MODE=local; no Cognito needed. Development only. */
export const isLocalAuth = import.meta.env.DEV && import.meta.env.VITE_AUTH_MODE === "local";

export const configureAuth = () => {
  if (isLocalAuth) return;
  Amplify.configure({
    Auth: {
      Cognito: {
        userPoolId: import.meta.env.VITE_COGNITO_USER_POOL_ID,
        userPoolClientId: import.meta.env.VITE_COGNITO_CLIENT_ID,
        loginWith: { email: true },
      },
    },
  });
  cognitoUserPoolsTokenProvider.setKeyValueStorage(memoryStorage);
};

export const getAccessToken = async () => {
  if (isLocalAuth) return "local-dev";
  const session = await fetchAuthSession();
  return session.tokens?.accessToken?.toString() ?? null;
};
