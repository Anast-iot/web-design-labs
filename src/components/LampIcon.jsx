// Проста SVG-ілюстрація лампи залежно від типу (в даних немає фото).
function LampIcon({ type }) {
  const shapes = {
    "Table lamp": (
      <>
        <path d="M40 28h40l8 32H32z" />
        <path d="M60 60v34M42 100h36M46 94h28" />
      </>
    ),
    "Ceiling lamp": (
      <>
        <path d="M60 8v26M30 52l30-18 30 18" />
        <circle cx="30" cy="60" r="10" />
        <circle cx="60" cy="68" r="10" />
        <circle cx="90" cy="60" r="10" />
      </>
    ),
    "Wall lamp": (
      <>
        <path d="M28 30v50M28 55h20c14 0 22-8 22-20" />
        <circle cx="70" cy="30" r="12" />
      </>
    ),
    "Outdoor lamp": (
      <>
        <path d="M24 24v40M24 36h26" />
        <path d="M50 28h28l-6 18H56z" />
        <path d="M58 56l-8 36M66 56v36M74 56l8 36" className="lamp-icon__beam" />
      </>
    ),
  };

  return (
    <svg
      className="lamp-icon"
      viewBox="0 0 120 110"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      role="img"
      aria-label={type}
    >
      {shapes[type] || <circle cx="60" cy="50" r="22" />}
    </svg>
  );
}

export default LampIcon;
