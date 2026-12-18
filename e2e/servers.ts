// 127.0.0.1, as behind nginx: keeps the loopback rewrite bug (see publicRewrites) covered.
export const APP_PORT = Number(process.env.E2E_PORT ?? 3311);
export const APP_ORIGIN = `http://127.0.0.1:${APP_PORT}`;

export const API_PORT = Number(process.env.E2E_API_PORT ?? 3312);
export const API_ORIGIN = `http://127.0.0.1:${API_PORT}`;
