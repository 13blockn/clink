import { createAuth0 } from "@auth0/auth0-vue";

export const auth0 = createAuth0({
  domain: "dev-q4kq0tofzhsx8bg4.us.auth0.com", // Try to grab from .env if possible, not sure why it doesn't work
  clientId: "oFZKTIdbXyW4JydYD7KFmo4SNDzYrUrk",
  authorizationParams: {
    //redirect_uri: window.location.origin,
    redirect_uri: import.meta.env.VITE_APP_URL,
    audience: import.meta.env.VITE_SERVICE_URL,
  },
});
