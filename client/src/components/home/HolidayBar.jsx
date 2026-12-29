import { Icon } from "../ui/Icon.jsx";

export default function HolidayBar({ hidden, onClose }) {
  return (
    <aside className="bar" id="bar" aria-label="Season's note" hidden={hidden}>
      <p>
        <span>
          Happy holidays
          <i>{" from the hills"}</i>
        </span>{" "}
        <a href="#shop">
          This season’s coffee and tea
          <svg aria-hidden="true" viewBox="0 0 8 14">
            <path d="M1 1l6 6-6 6" />
          </svg>
        </a>
      </p>
      <button className="x" type="button" onClick={onClose} aria-label="Close this note">
        <Icon name="close" />
      </button>
    </aside>
  );
}
