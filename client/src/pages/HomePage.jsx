import AppLayout from "../components/layout/AppLayout.jsx";
import HeroSection from "../components/home/HeroSection.jsx";
import StatementSection from "../components/home/StatementSection.jsx";
import DoorsSection from "../components/home/DoorsSection.jsx";
import IndexSection from "../components/home/IndexSection.jsx";
import ShopSection from "../components/home/ShopSection.jsx";
import VowSection from "../components/home/VowSection.jsx";
import RitualSection from "../components/home/RitualSection.jsx";
import GiftFinderSection from "../components/home/GiftFinderSection.jsx";
import PauseSection from "../components/home/PauseSection.jsx";
import NamedForYouSection from "../components/home/NamedForYouSection.jsx";
import ScanSection from "../components/home/ScanSection.jsx";
import TeaserSection from "../components/home/TeaserSection.jsx";
import ClosingSection from "../components/home/ClosingSection.jsx";
import HolidayBar from "../components/home/HolidayBar.jsx";
import HolidayWish from "../components/home/HolidayWish.jsx";
import QuickViewDialog from "../components/home/QuickViewDialog.jsx";
import { useShopUi } from "../context/ShopUiContext.jsx";
import useHeroPan from "../hooks/useHeroPan.js";
import useHolidayWish from "../hooks/useHolidayWish.js";
import useScrollSpy from "../hooks/useScrollSpy.js";
import useShopActions from "../hooks/useShopActions.js";

export default function HomePage() {
  const { quickId, bagOpen, barHidden, setBarHidden, setWishHidden, setWishGoing } = useShopUi();
  const { dismissWish, dismissBar } = useHolidayWish({
    setBarHidden,
    setWishHidden,
    setWishGoing,
    dialogOpen: Boolean(quickId || bagOpen),
  });

  useHeroPan();
  useScrollSpy();
  useShopActions();

  return (
    <>
      {/* Sits before .nav and <main> so the bar's sibling CSS can lift the header and hero clouds. */}
      <HolidayBar hidden={barHidden} onClose={dismissBar} />
      <AppLayout home page="home">
        <main id="main">
          <HeroSection />
          <StatementSection />
          <DoorsSection />
          <IndexSection />
          <ShopSection />
          <VowSection />
          <RitualSection />
          <GiftFinderSection />
          <PauseSection />
          <NamedForYouSection />
          <ScanSection />
          <TeaserSection />
          <ClosingSection />
        </main>
        <HolidayWish onDismiss={dismissWish} />
        <QuickViewDialog />
      </AppLayout>
    </>
  );
}
