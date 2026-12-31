// The browser calls /api on this site; Next forwards it to the backend, so the login cookie is first-party.
const backend = (process.env.BACKEND_URL || "http://localhost:5000").replace(/\/$/, "");
export default { async rewrites() { return [{ source: "/api/:path*", destination: `${backend}/api/:path*` }]; } };
