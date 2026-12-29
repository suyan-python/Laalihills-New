import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import AppLayout from "./components/layout/AppLayout.jsx";
import LegacyRedirect from "./components/layout/LegacyRedirect.jsx";
import HomePage from "./pages/HomePage.jsx";
import StoryPage from "./pages/StoryPage.jsx";
import HelpPage from "./pages/HelpPage.jsx";
import ShippingPage from "./pages/ShippingPage.jsx";
import ReturnsPage from "./pages/ReturnsPage.jsx";
import PrivacyPage from "./pages/PrivacyPage.jsx";
import TermsPage from "./pages/TermsPage.jsx";
import usePageMeta from "./hooks/usePageMeta.js";
import { PAGE_META } from "./services/pageMeta.js";

function InfoPage({ page, children }) {
  return <AppLayout home={false} page={page}>{children}</AppLayout>;
}

export default function App() {
  const { pathname } = useLocation();
  const meta = PAGE_META[pathname] || PAGE_META["/"];
  usePageMeta({ ...meta, path: pathname });

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/our-story" element={<InfoPage page="story"><StoryPage /></InfoPage>} />
      <Route path="/help" element={<InfoPage page="help"><HelpPage /></InfoPage>} />
      <Route path="/shipping" element={<InfoPage page="shipping"><ShippingPage /></InfoPage>} />
      <Route path="/returns" element={<InfoPage page="returns"><ReturnsPage /></InfoPage>} />
      <Route path="/privacy" element={<InfoPage page="privacy"><PrivacyPage /></InfoPage>} />
      <Route path="/terms" element={<InfoPage page="terms"><TermsPage /></InfoPage>} />
      <Route path="*" element={<LegacyRedirect />} />
    </Routes>
  );
}
