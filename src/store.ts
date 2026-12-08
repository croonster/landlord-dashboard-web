import { createLandlordStore } from "@croonster/landlord-store";
import { getAccessToken } from "./auth/amplify";

export const store = createLandlordStore({
  baseUrl: import.meta.env.VITE_API_URL,
  getAccessToken,
});
