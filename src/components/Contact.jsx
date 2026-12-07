import Icon from "./Icon";
import { rm, site } from "../data/site";

export default function Contact() {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="cta">
        <strong id="contact-title">Book a site visit today!</strong>
        <small>Call your Kamdhenu RM · {rm.phone}</small>
      </div>
      <ul className="contact-row">
        <li>
          <Icon name="phone" />
          <a href={site.phoneHref}>{site.phone}</a>
        </li>
        <li>
          <Icon name="mail" />
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </li>
        <li>
          <Icon name="globe" />
          <a href={site.website} target="_blank" rel="noopener noreferrer">
            {site.websiteLabel}
          </a>
        </li>
      </ul>
    </section>
  );
}
