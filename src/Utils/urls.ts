const USER_SERVICE_BASE_URL = "https://localhost:7000/api";

export const USER_SERVICE_URLS = {
  AUTHENTICATION: {
    LOGIN: `${USER_SERVICE_BASE_URL}/authentication/login`,
    REFRESH_TOKEN: `${USER_SERVICE_BASE_URL}/authentication/refresh`,
    LOGOUT: `${USER_SERVICE_BASE_URL}/authentication/logout`,
  },

  USERS: {
    GET_ALL: `${USER_SERVICE_BASE_URL}/users`,
  },

  PRODUCTS: {
    GET_ALL: `${USER_SERVICE_BASE_URL}/products`,
    GET_BY_ID: (id: string) => `${USER_SERVICE_BASE_URL}/products/${id}`,
    CREATE: `${USER_SERVICE_BASE_URL}/products`,
    UPDATE: (id: string) => `${USER_SERVICE_BASE_URL}/products/${id}`,
    DELETE: (id: string) => `${USER_SERVICE_BASE_URL}/products/${id}`,
  }
};

