import CheckList from "./CheckList";
import Icon from "./Icon";
import rmPhoto from "../assets/photos/rm.jpg";
import p1 from "../assets/photos/image copy 5.png";
import p2 from "../assets/photos/image copy 4.png";
import p3 from "../assets/photos/image copy 3.png";
import { projects, rm } from "../data/site";

const photos = [p1, p2, p3];

export default function Relationship() {
  return (
    <div className="rm-row">
      <section
        className="card rm-card"
        aria-label="Relationship manager profile"
      >
        <div className="rm-shot">
          <img
            className="rm-photo"
            src={rmPhoto}
            alt="Portrait of your relationship manager"
            width="1000"
            height="1500"
          />
          <div className="rm-id">
            <p className="rm-name">{rm.name}</p>
            <p className="rm-stars" aria-label="Five stars">
              ★ ★ ★ ★ ★
            </p>
          </div>
        </div>
        <div className="rm-facts">
          <dl className="rm-stats">
            <div>
              <dd>{rm.projects}</dd>
              <dt>Projects handled</dt>
            </div>
            <div>
              <dd>{rm.years}</dd>
              <dt>Years with us</dt>
            </div>
          </dl>
          <a className="rm-call" href={`tel:${rm.phone.replace(/\s/g, "")}`}>
            <Icon name="phone" />
            <span>{rm.phone}</span>
          </a>
        </div>
      </section>
      <section className="card works" aria-labelledby="rm-title">
        <div className="card-body works-body">
          <div>
            <h2 id="rm-title">Your relationship manager</h2>
            <p className="hindi" lang="hi-Latn">
              Ek naam, ek number, poori zimmedari.
            </p>
            <CheckList
              items={[
                "One dedicated RM for your project: a single point of contact",
                "See their past projects first, so you know who you are working with",
                "Regular follow-ups until your project is handed over",
              ]}
            />
          </div>
          <ul className="projects">
            {projects.map((p, i) => (
              <li key={i}>
                <img
                  className="photo"
                  src={photos[i]}
                  alt="Tiles laid on a finished project"
                  width="1000"
                  height="667"
                />
                <span>{p.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
