export function Icon({ name, className }) {
  return (
    <svg aria-hidden="true" className={className}>
      <use href={`#lh-${name}`} />
    </svg>
  );
}

export default Icon;
