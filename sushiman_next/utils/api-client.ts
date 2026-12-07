import { Api } from "./API";

export const api = new Api(
    `${process.env.NEXT_PUBLIC_API_URL}/api/`,
    "accounts/refresh/",
    "accounts/csrf/",
);