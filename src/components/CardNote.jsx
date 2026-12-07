import Icon from "./Icon";

export default function CardNote({ icon, children }) {
  return (
    <p className="card-note">
      <span className="note-icon">
        <Icon name={icon} />
      </span>
      <span>{children}</span>
    </p>
  );
}
