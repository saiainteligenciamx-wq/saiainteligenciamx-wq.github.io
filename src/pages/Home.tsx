import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import ImageWithFallback from "../components/common/ImageWithFallback";
import { MuseumIcon } from "../components/home/AreaIcons";
import { areas, stores } from "../data/areas";
import "../styles/home.css";

// Logos: save them as public/images/logo1.png and public/images/logo2.png.
const logos = [
  { src: "/images/logo1.png", name: "Secretaría de Cultura", width: 196 },
  { src: "/images/logo2.png", name: "MMAPO", width: 122 },
];

const capitalize = (text: string) => text[0].toUpperCase() + text.slice(1);

export default function Home() {
  // Only visual for now: neither choice changes the data of the other pages.
  const [role, setRole] = useState(areas[0].name);
  const [store, setStore] = useState(stores[0]);

  return (
    <div className="home">
      <div className="home-prototype">
        <label htmlFor="home-role">Prototipo: probar como</label>
        <select
          id="home-role"
          value={role}
          onChange={(event) => setRole(event.target.value)}
        >
          {areas.map(({ name }) => (
            <option key={name} value={name}>
              {name}, {store.type}
            </option>
          ))}
        </select>
      </div>

      <header className="home-header">
        <div className="home-logos">
          {logos.map(({ src, name, width }) => (
            <ImageWithFallback
              key={src}
              src={src}
              alt={name}
              className="home-logo"
              fallback={
                <span className="home-logo-empty" style={{ width }}>
                  Logo {name}
                </span>
              }
            />
          ))}
        </div>
        <p className="home-user">
          <strong>Usuario Administrador</strong>
          <span>
            {role}, {store.type}
          </span>
        </p>
      </header>

      <section className="home-store" aria-label="Tienda actual">
        <MuseumIcon />
        <p>
          <span>Estás trabajando en la {store.type}</span>
          <strong>{store.name}</strong>
        </p>
        <div className="home-store-options">
          {stores.map((option) => {
            const isCurrent = option === store;
            return (
              <button
                key={option.name}
                aria-pressed={isCurrent}
                onClick={() => setStore(option)}
              >
                <span>
                  <strong>{option.name}</strong>
                  <span>
                    {isCurrent
                      ? `${capitalize(option.type)}, sesión actual`
                      : `Entrar a la ${option.type}`}
                  </span>
                </span>
                {isCurrent ? <Check size={18} /> : <ArrowRight size={18} />}
              </button>
            );
          })}
        </div>
      </section>

      <main className="home-main">
        <h1>MUSA</h1>
        <p>Selecciona un área para ver sus herramientas</p>
        <nav className="home-areas" aria-label="Áreas">
          {areas.map(({ name, description, path, icon: Icon }) => (
            <Link key={name} to={path} className="home-area">
              <Icon />
              <h2>{name}</h2>
              <p>{description}</p>
            </Link>
          ))}
        </nav>
      </main>
    </div>
  );
}
