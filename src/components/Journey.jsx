import Icon from "./Icon";
import { journey } from "../data/site";

export default function Journey() {
  return (
    <section
      id="how-it-works"
      className="card journey"
      aria-labelledby="journey-title"
    >
      <h2 id="journey-title">Your site, our service · step by step</h2>
      <ol className="steps">
        {journey.map((step) => (
          <li className="step" key={step.title}>
            <span className="step-icon">
              <Icon name={step.icon} />
            </span>
            <strong>{step.title}</strong>
            <span>{step.description}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
