import { useBag } from "../../context/BagContext.jsx";
import { useShopUi } from "../../context/ShopUiContext.jsx";

export default function Toast() {
  const { toast } = useBag();
  const { openBag } = useShopUi();

  return (
    <div
      className={`toast${toast ? " is-on" : ""}`}
      id="toast"
      role="status"
      aria-live="polite"
    >
      {toast && (
        <>
          <span>{toast.message}</span>
          <button className="link" type="button" onClick={() => openBag()}>
            View bag
          </button>
        </>
      )}
    </div>
  );
}
