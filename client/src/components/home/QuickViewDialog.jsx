import { useEffect, useRef } from "react";
import { Icon } from "../ui/Icon.jsx";
import { useShopUi } from "../../context/ShopUiContext.jsx";
import QuickViewBody from "../shop/QuickViewBody.jsx";

export default function QuickViewDialog() {
  const { quickId, closeQuick } = useShopUi();
  const ref = useRef(null);

  useEffect(() => {
    const dlg = ref.current;
    if (!dlg) return;
    if (quickId && !dlg.open) dlg.showModal();
    if (!quickId && dlg.open) dlg.close();
  }, [quickId]);

  useEffect(() => {
    const dlg = ref.current;
    if (!dlg) return;
    const onCancel = () => closeQuick();
    const onClick = (e) => {
      if (e.target !== dlg) return;
      const r = dlg.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
        closeQuick();
    };
    dlg.addEventListener("cancel", onCancel);
    dlg.addEventListener("click", onClick);
    return () => {
      dlg.removeEventListener("cancel", onCancel);
      dlg.removeEventListener("click", onClick);
    };
  }, [closeQuick]);

  return (
    <dialog className="quick" id="quick" aria-labelledby="quick-title" ref={ref}>
      <button className="x" type="button" onClick={closeQuick} aria-label="Close">
        <Icon name="close" />
      </button>
      {quickId && <QuickViewBody key={quickId} id={quickId} />}
    </dialog>
  );
}
