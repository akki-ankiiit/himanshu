import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";
import { site, visitServices } from "../data/site";
import { buildVisitEmail } from "../lib/visitRequest";

export default function VisitDialog({ open, onClose }) {
  const dialogRef = useRef(null);
  const [status, setStatus] = useState("");

  // Native <dialog> handles the focus trap, Escape and restoring trigger focus.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (open && !dialog.open) {
      setStatus("");
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  function closeDialog() {
    dialogRef.current?.close();
  }

  function onBackdropClick(event) {
    if (event.target !== dialogRef.current) return;
    const bounds = dialogRef.current.getBoundingClientRect();
    const outside =
      event.clientX < bounds.left ||
      event.clientX > bounds.right ||
      event.clientY < bounds.top ||
      event.clientY > bounds.bottom;
    if (outside) closeDialog();
  }

  function submitRequest(event) {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget));
    if (!values.name.trim() || !values.city.trim()) {
      setStatus("Please enter your name and city.");
      return;
    }
    window.location.href = buildVisitEmail(values);
    setStatus(
      `Your email draft is ready. Send it from your email app to submit the request. If your email app did not open, call ${site.phone}.`,
    );
  }

  return (
    <dialog
      ref={dialogRef}
      id="visit-dialog"
      aria-labelledby="visit-title"
      aria-describedby="visit-description"
      onClose={onClose}
      onClick={onBackdropClick}
    >
      <button
        className="close"
        type="button"
        aria-label="Close request form"
        onClick={closeDialog}
      >
        <Icon name="close" />
      </button>
      <h2 id="visit-title">Let’s plan a site visit.</h2>
      <p id="visit-description">
        Share a few details to prepare an email request for the Kamdhenu team.
      </p>
      <form id="visit-form" onSubmit={submitRequest}>
        <div className="form-grid">
          <label>
            Your name
            <input name="name" autoComplete="name" required maxLength={100} />
          </label>
          <label>
            Phone number
            <input
              name="phone"
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              required
              maxLength={24}
              pattern={"[+0-9 \\(\\)\\-]{7,24}"}
              title="Enter a phone number with at least 7 characters"
            />
          </label>
          <label>
            City
            <input
              name="city"
              autoComplete="address-level2"
              required
              maxLength={100}
            />
          </label>
          <label>
            What do you need?
            <select name="service" defaultValue={visitServices[0]}>
              {visitServices.map((service) => (
                <option key={service} value={service}>
                  {service}
                </option>
              ))}
            </select>
          </label>
          <label className="full">
            A little about your project{" "}
            <span className="optional">(optional)</span>
            <textarea
              name="project"
              maxLength={1500}
              placeholder="Site location, tile size or project stage"
            />
          </label>
          <div className="full form-disclaimer">
            This opens a draft in your email app. Send the email to submit your
            request. You can also{" "}
            <a className="text-link" href={site.phoneHref}>
              call the team
            </a>
            .
          </div>
          <button className="button full" type="submit">
            Prepare email request
          </button>
        </div>
      </form>
      <p className="form-status" role="status" aria-live="polite">
        {status}
      </p>
    </dialog>
  );
}
