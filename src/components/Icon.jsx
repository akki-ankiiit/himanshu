/** Shared icons. Add new named paths here to keep the visual style consistent. */
const paths = {
  check: (
    <>
      {" "}
      <path d="m5 12 4 4L19 6" />{" "}
    </>
  ),
  team: (
    <>
      {" "}
      <path d="M15 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      <circle cx="8" cy="7" r="4" />{" "}
    </>
  ),
  tool: (
    <>
      {" "}
      <path d="m14.7 6.3 3 3L21 6a6 6 0 0 1-7.9 7.9l-6.8 6.8a2.1 2.1 0 0 1-3-3l6.8-6.8A6 6 0 0 1 18 3z" />{" "}
    </>
  ),
  person: (
    <>
      {" "}
      <circle cx="12" cy="7" r="4" />
      <path d="M4 21v-2a8 8 0 0 1 16 0v2" />{" "}
    </>
  ),
  box: (
    <>
      {" "}
      <path d="m12 3 9 5v9l-9 5-9-5V8zM3 8l9 5 9-5M12 13v9M7.5 5.5l9 5" />{" "}
    </>
  ),
  lab: (
    <>
      {" "}
      <path d="M9 3h6M10 3v6L4 19a1.3 1.3 0 0 0 1 2h14a1.3 1.3 0 0 0 1-2L14 9V3M7 15h10" />{" "}
    </>
  ),
  train: (
    <>
      {" "}
      <path d="M3 3h18v13H3zM12 16v5M8 21h8M7 7h10M7 11h6" />{" "}
    </>
  ),
  phone: (
    <>
      {" "}
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a1 1 0 0 1 1 .9l.5 3a1 1 0 0 1-.3.9L6.5 8.6a16 16 0 0 0 8.9 8.9l1.8-1.8a1 1 0 0 1 .9-.3l3 .5a1 1 0 0 1 .9 1z" />{" "}
    </>
  ),
  file: (
    <>
      {" "}
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h5" />{" "}
    </>
  ),
  clock: (
    <>
      {" "}
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />{" "}
    </>
  ),
  close: (
    <>
      {" "}
      <path d="m6 6 12 12M6 18 18 6" />{" "}
    </>
  ),
  pin: (
    <>
      <path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  arrow: (
    <>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </>
  ),
  mail: (
    <>
      <path d="M3 5h18v14H3zM3 7l9 6 9-6" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
    </>
  ),
  plus: (
    <>
      {" "}
      <path d="M12 5v14M5 12h14" />{" "}
    </>
  ),
};
export default function Icon({ name, className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      {paths[name]}
    </svg>
  );
}
