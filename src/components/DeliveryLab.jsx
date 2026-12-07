import CardNote from "./CardNote";
import CheckList from "./CheckList";
import delivery from "../assets/photos/delivery.jpg";
import lab from "../assets/photos/image copy 9.png";

export default function DeliveryLab() {
  return (
    <section className="pair delivery-pair" aria-labelledby="logistics-title">
      <h2 id="logistics-title" className="sr-only">
        Delivery and product demonstrations
      </h2>
      <article className="card" aria-labelledby="delivery-title">
        <div className="shot">
          <img
            className="photo"
            src={delivery}
            alt="A Kamdhenu delivery truck loaded with adhesive bags reaches a construction site"
            width="1000"
            height="667"
          />
        </div>
        <div className="card-body">
          <h3 id="delivery-title">2-hour delivery</h3>
          <p className="hindi" lang="hi-Latn">
            Kaam kabhi nahi rukega.
          </p>
          <CheckList
            items={[
              "Stock in your city, close to your site",
              "Managed warehouse: fresh stock, stored dry and stacked right",
              "Order and get delivery within 2 hours, so work never stops",
            ]}
          />
          <CardNote icon="clock">
            Out of stock mid-job? One call,
            <br />
            fresh bags reach you in 2 hours.
          </CardNote>
        </div>
      </article>
      <article className="card" aria-labelledby="lab-title">
        <div className="shot">
          <img
            className="photo"
            src={lab}
            alt="The Kamdhenu mobile lab van with its product display open"
            width="676"
            height="256"
          />
        </div>
        <div className="card-body">
          <h3 id="lab-title">Lab on wheels</h3>
          <p className="hindi" lang="hi-Latn">
            Our sampling van · Pehle dekho, phir lo.
          </p>
          <CheckList
            items={[
              "The van comes to your site with the full product range",
              "Live demo on your own tiles before you buy",
              "Compare grades side by side and choose with confidence",
            ]}
          />
          <CardNote icon="lab">
            A mobile lab at your doorstep: proof before purchase.
          </CardNote>
        </div>
      </article>
    </section>
  );
}
