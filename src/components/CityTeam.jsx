import CardNote from "./CardNote";
import Icon from "./Icon";
import teamPhoto from "../assets/photos/image copy.png";
import { profile, team } from "../data/site";

export default function CityTeam() {
  return (
    <section id="city-team" className="card city" aria-labelledby="city-title">
      <div className="shot">
        <img
          className="photo"
          src={teamPhoto}
          alt="The Kamdhenu Adhesive team standing together at an exhibition stand"
          width="5750"
          height="1146"
        />
      </div>
      <div className="card-body">
        <div className="city-head">
          <div>
            <h2 id="city-title">A full team for your city</h2>
            <p className="hindi" lang="hi-Latn">
              Ek salesman nahi, poori team.
            </p>
          </div>
          <p className="team-total">
            <b>{profile.teamSize}</b>
            <span>
              <strong>People dedicated</strong>
              to {profile.city}, on call for your sites
            </span>
          </p>
        </div>
        <ul className="roles">
          {team.map((role) => (
            <li key={role.title}>
              <Icon name={role.icon} />
              <span>{role.title}</span>
              <b>{role.count}</b>
            </li>
          ))}
        </ul>
        <p className="card-note city-note">
          Not a salesman who visits once a month. A full team that lives and
          works in your city.
        </p>
      </div>
    </section>
  );
}
