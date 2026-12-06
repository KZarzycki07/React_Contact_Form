import { useState } from "react";
import { Link } from "react-router-dom";

function Kontakt() {
  const Numer = "Dostępny po kontakcie mailowym";
  const mail = "zarzycki421@gmail.com";
  const [value, setvalue] = useState("Proszę wybrać opcję kontaktu");

  return (
    <>
      <div id="flexbox">
        <div id="kontakt">
          <aside>
            <Link to="/formularz" className="przycisk-bok">
              {" "}
              Strona kontaktowa{" "}
            </Link>
            <button onClick={() => setvalue(Numer)} className="przycisk-bok">
              Numer telefonu
            </button>
            <button onClick={() => setvalue(mail)} className="przycisk-bok">
              E-mail
            </button>
            <div id="wartosc">
              <p>{value}</p>
            </div>
          </aside>
        </div>

        <div id="flexbox-info">
          <div id="Omnie">
            <h2>O mnie</h2>

            <section>
              <p>
              Mam 19 lat i kończę V klasę technikum. Najlepiej czuję się w budowaniu interfejsów i przejrzystych układów, a po godzinach tworzę własne projekty. Szukam stażu, na którym będę mógł uczyć się od bardziej doświadczonych osób, brać udział w realnych zadaniach i z każdym dniem pisać coraz czystszy kod.
              <br />
              <br />
              Niezależnie od Państwa werdyktu,będę bardzo wdzięczny za feedback w postaci wysłania formularza (w zakładce Strona Kontaktowa lub w projekcie nr 1. moich stron Vue ) gdzie można ująć najbardziej rażące błędy bądź poprawki które sprawią że strona będzie bardziej przejrzysta
              </p>
            </section>
          </div>

          <div id="MojeStrony">
            <h2>Pozostałe Projekty</h2>
            <ol>
              <li><a href="https://projekt-kz.surge.sh">Strona Vue Tracker-Formularz</a></li>
              <li><a href="https://projekt-router.surge.sh">Projekt Wizytowka-Formularz </a></li>
              <li><a href="https://projekt-dashboard.surge.sh">Projekt Lokalny Dashboard</a></li>
            </ol>
            
          </div>

          <div id="MojStack">
            <h2>Mój Stack Technologiczny</h2>
            <ol>
              <li>Html</li>
              <li>Css</li>
              <li>Vue</li>
              <li>React</li>
              <li>TypeScript</li>
            </ol>
          </div>

        </div>
      </div>
    </>
  );
}

export default Kontakt;
