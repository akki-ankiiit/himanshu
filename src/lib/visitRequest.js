import { site } from "../data/site.js";

/** Creates a draft only. Sending happens in the visitor's email application. */
export function buildVisitEmail({ name, phone, city, service, project }) {
  const body = [
    "Hello Kamdhenu team,",
    "",
    `I would like to request: ${service}`,
    "",
    `Name: ${name.trim()}`,
    `Phone: ${phone.trim()}`,
    `City: ${city.trim()}`,
    "",
    `Project details: ${project.trim() || "To be discussed"}`,
    "",
    "Please contact me to discuss the next steps.",
  ].join("\n");
  const subject = `Site support request — ${city.trim()}`;
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
