import CardNote from "./CardNote";
import CheckList from "./CheckList";
import training from "../assets/photos/site training.png";
import siteVisit from "../assets/photos/site-visit-team.jpg";

export default function Services() {
  return (
    <section id="promise" className="pair" aria-labelledby="support-title">
      <h2 id="support-title" className="sr-only">
        Support on your site
      </h2>
      <article className="card" aria-labelledby="training-title">
        <div className="shot">
          <img
            className="photo"
            src={training}
            alt="Kamdhenu team members discussing the work with applicators on site"
            width="680"
            height="256"
          />
        </div>
        <div className="card-body">
          <h3 id="training-title">Site training</h3>
          <p className="hindi" lang="hi-Latn">
            Aapke karigar, expert ban jaayein.
          </p>
          <CheckList
            items={[
              "Hands-on demo for your applicators, at your own site",
              "Correct mixing, trowel size and open time for every tile",
              "Fewer hollow tiles, less rework and less wastage",
            ]}
          />
          <CardNote icon="train">
            Trained applicators finish faster and tiles last longer.
          </CardNote>
        </div>
      </article>
      <article className="card" aria-labelledby="visit-title">
        <div className="shot">
          <img
            className="photo"
            src={siteVisit}
            alt="The Kamdhenu technical team on a site visit"
            width="1000"
            height="667"
          />
        </div>
        <div className="card-body">
          <h3 id="visit-title">Site visit &amp; evaluation</h3>
          <p className="hindi" lang="hi-Latn">
            Pehle site samjho, phir product chuno.
          </p>
          <CheckList
            items={[
              "Technical engineer checks the surface before work starts",
              "Studies tile size, area and exposure (inside, outside, wet)",
              "Recommends the right grade (K50 · K60 · K80 · K90 · X) and the exact bag count",
            ]}
          />
          <CardNote icon="file">
            Right product, right quantity: no over-buying, no failures.
          </CardNote>
        </div>
      </article>
    </section>
  );
}
