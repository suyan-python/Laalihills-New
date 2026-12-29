import { Navigate, useLocation } from "react-router-dom";

const CLEAN = {
  "/index.html": "/",
  "/our-story.html": "/our-story",
  "/help.html": "/help",
  "/shipping.html": "/shipping",
  "/returns.html": "/returns",
  "/privacy.html": "/privacy",
  "/terms.html": "/terms",
};

// Old .html links stay alive and keep ?pay=... and #... with them.
export default function LegacyRedirect() {
  const { pathname, search, hash } = useLocation();
  const to = CLEAN[pathname] || "/";
  return <Navigate to={`${to}${search}${hash}`} replace />;
}
