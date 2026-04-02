// Vi importerar useState — en "hook" som låter oss spara och uppdatera värden
// som komponenten "kommer ihåg" mellan renderingar (t.ex. sortering, filter)
import { useState } from "react";
import "./ProgrammingLanguageList.css";

// Här är vår data — en array med objekt. Varje språk har ett unikt id,
// namn, årtal, skapare, paradigm och en popularitetsranking.
// Vi lägger datan utanför komponenten eftersom den aldrig ändras.
// prettier-ignore
const languages = [
  { id: 1, name: "Python", year: 1991, creator: "Guido van Rossum", paradigm: "Multi-paradigm", popularity: 1 },
  { id: 2, name: "JavaScript", year: 1995, creator: "Brendan Eich", paradigm: "Multi-paradigm", popularity: 2 },
  { id: 3, name: "Java", year: 1995, creator: "James Gosling", paradigm: "Object-oriented", popularity: 3 },
  { id: 4, name: "C++", year: 1985, creator: "Bjarne Stroustrup", paradigm: "Multi-paradigm", popularity: 4 },
  { id: 5, name: "TypeScript", year: 2012, creator: "Anders Hejlsberg", paradigm: "Multi-paradigm", popularity: 5 },
  { id: 6, name: "C#", year: 2000, creator: "Anders Hejlsberg", paradigm: "Multi-paradigm", popularity: 6 },
  { id: 7, name: "C", year: 1972, creator: "Dennis Ritchie", paradigm: "Procedural", popularity: 7 },
  { id: 8, name: "Go", year: 2009, creator: "Robert Griesemer", paradigm: "Multi-paradigm", popularity: 8 },
  { id: 9, name: "PHP", year: 1995, creator: "Rasmus Lerdorf", paradigm: "Multi-paradigm", popularity: 9 },
  { id: 10, name: "R", year: 1993, creator: "Ross Ihaka", paradigm: "Multi-paradigm", popularity: 10 },
  { id: 11, name: "SQL", year: 1974, creator: "Donald Chamberlin", paradigm: "Declarative", popularity: 11 },
  { id: 12, name: "Dart", year: 2011, creator: "Lars Bak", paradigm: "Multi-paradigm", popularity: 12 },
  { id: 13, name: "Scala", year: 2004, creator: "Martin Odersky", paradigm: "Multi-paradigm", popularity: 13 },
  { id: 14, name: "Rust", year: 2015, creator: "Graydon Hoare", paradigm: "Multi-paradigm", popularity: 14 },
  { id: 15, name: "Perl", year: 1987, creator: "Larry Wall", paradigm: "Multi-paradigm", popularity: 15 },
  { id: 16, name: "Swift", year: 2014, creator: "Chris Lattner", paradigm: "Multi-paradigm", popularity: 16 },
  { id: 17, name: "Kotlin", year: 2011, creator: "JetBrains", paradigm: "Multi-paradigm", popularity: 17 },
  { id: 18, name: "Ruby", year: 1995, creator: "Yukihiro Matsumoto", paradigm: "Multi-paradigm", popularity: 18 },
  { id: 19, name: "Lua", year: 1993, creator: "Roberto Ierusalimschy", paradigm: "Multi-paradigm", popularity: 19 },
  { id: 20, name: "Haskell", year: 1990, creator: "Lennart Augustsson", paradigm: "Functional", popularity: 20 },
  { id: 21, name: "Elixir", year: 2011, creator: "José Valim", paradigm: "Functional", popularity: 21 },
  { id: 22, name: "Clojure", year: 2007, creator: "Rich Hickey", paradigm: "Functional", popularity: 22 },
  { id: 23, name: "Julia", year: 2012, creator: "Jeff Bezanson", paradigm: "Multi-paradigm", popularity: 23 },
  { id: 24, name: "Erlang", year: 1986, creator: "Joe Armstrong", paradigm: "Functional", popularity: 24 },
  { id: 25, name: "MATLAB", year: 1984, creator: "Cleve Moler", paradigm: "Multi-paradigm", popularity: 25 },
  { id: 26, name: "Objective-C", year: 1984, creator: "Brad Cox", paradigm: "Object-oriented", popularity: 26 },
  { id: 27, name: "Groovy", year: 2003, creator: "James Strachan", paradigm: "Multi-paradigm", popularity: 27 },
  { id: 28, name: "F#", year: 2005, creator: "Don Syme", paradigm: "Multi-paradigm", popularity: 28 },
  { id: 29, name: "COBOL", year: 1959, creator: "Grace Hopper", paradigm: "Procedural", popularity: 29 },
  { id: 30, name: "Fortran", year: 1957, creator: "John Backus", paradigm: "Multi-paradigm", popularity: 30 },
];

// Vi plockar ut alla unika paradigm (t.ex. "Functional", "Multi-paradigm")
// så vi kan visa dem som checkboxar i filtret senare
const paradigms = getUniqueParadigms();

// Hjälpfunktion som loopar igenom alla språk och samlar unika paradigm.
// Om ett paradigm redan finns i listan hoppar vi över det med "continue".
function getUniqueParadigms() {
  const paradigms = [];

  for (const lang of languages) {
    if (paradigms.includes(lang.paradigm)) {
      continue;
    }

    paradigms.push(lang.paradigm);
  }

  return paradigms;
}

// Huvudkomponenten! Här samlar vi allt — filter, sortering och tabellen.
function ProgrammingLanguageList() {
  // useState ger oss två saker: det nuvarande värdet + en funktion för att ändra det.
  // "popularity-inc" är startvärdet — vi sorterar på popularitet (stigande) från början.
  const [sortType, setSortType] = useState("popularity-inc");

  // Här sparar vi alla filtervärden i ett enda objekt.
  // Tomma strängar ("") betyder "inget filter aktivt" för det fältet.
  // ignoredParadigms är en array med paradigm som användaren har bockat bort.
  const [filter, setFilter] = useState({
    "from-year": "",
    "to-year": "",
    "from-popularity": "",
    "to-popularity": "",
    name: "",
    creator: "",
    ignoredParadigms: [],
  });

  // Vi konverterar filtervärden från strängar till siffror.
  // Om fältet är tomt sätter vi ett default-värde (0 eller MAX_VALUE)
  // så att filtret inte blockerar något i onödan.
  let fromYear =
    filter["from-year"].length === 0 ? 0 : Number.parseInt(filter["from-year"]);

  let toYear =
    filter["to-year"].length === 0
      ? Number.MAX_VALUE
      : Number.parseInt(filter["to-year"]);

  let fromPopularity =
    filter["from-popularity"].length === 0
      ? 0
      : Number.parseInt(filter["from-popularity"]);

  let toPopularity =
    filter["to-popularity"].length === 0
      ? Number.MAX_VALUE
      : Number.parseInt(filter["to-popularity"]);

  // Vi väljer vilken sorteringsfunktion vi ska använda baserat på sortType.
  // Varje jämförelsefunktion tar två element (a, b) och returnerar:
  //   negativt tal = a kommer först, positivt = b kommer först
  // localeCompare() jämför strängar alfabetiskt (funkar med svenska tecken!)
  let sortingFunction = (a, b) => a.popularity - b.popularity;
  if (sortType === "popularity-dec")
    sortingFunction = (a, b) => b.popularity - a.popularity;
  else if (sortType === "year-inc") sortingFunction = (a, b) => a.year - b.year;
  else if (sortType === "year-dec") sortingFunction = (a, b) => b.year - a.year;
  else if (sortType === "name-inc")
    sortingFunction = (a, b) => a.name.localeCompare(b.name);
  else if (sortType === "name-dec")
    sortingFunction = (a, b) => b.name.localeCompare(a.name);

  // Här kombinerar vi .filter() och .toSorted() — precis som på lektionen!
  // .filter() tar bort språk som inte matchar våra filter.
  // .toSorted() skapar en ny sorterad array (utan att ändra originalet).
  // Varje gång filter eller sortType ändras körs komponenten om,
  // och vi får en ny processedLanguages med rätt resultat.
  const processedLanguages = languages
    .filter((lang) => {
      // Filtrera på år — return false = "ta inte med det här språket"
      if (lang.year < fromYear || lang.year > toYear) {
        return false;
      }

      // Filtrera på popularitet
      if (lang.popularity < fromPopularity || lang.popularity > toPopularity) {
        return false;
      }

      // Vi gör toLowerCase() på båda sidor så att sökningen inte bryr sig
      // om stora/små bokstäver (t.ex. "python" matchar "Python")
      if (!lang.name.toLowerCase().includes(filter.name.toLowerCase())) {
        return false;
      }

      if (!lang.creator.toLowerCase().includes(filter.creator.toLowerCase())) {
        return false;
      }

      // Om paradigmet finns i ignoredParadigms-listan filtrerar vi bort det
      if (filter.ignoredParadigms.includes(lang.paradigm)) {
        return false;
      }

      // Om vi kommer hit har språket klarat alla filter — vi behåller det!
      return true;
    })
    .toSorted(sortingFunction);
  console.log(filter);

  return (
    <div>
      {/* Vi skickar ner filter-state och setFilter till filter-komponenten.
          Så kan den läsa och uppdatera filtret, men datan "bor" här uppe. */}
      <ProgrammingLanguageFilter filter={filter} setFilter={setFilter} />

      <table className="programming-list">
        <thead>
          <tr>
            {/* Varje th (table header) har en onClick som togglar sorteringen.
                Om vi redan sorterar på t.ex. "popularity-inc", byter vi till "popularity-dec"
                och vice versa. Det här är conditional rendering med ternary (? :) */}
            <th
              onClick={() =>
                setSortType(
                  sortType === "popularity-inc"
                    ? "popularity-dec"
                    : "popularity-inc",
                )
              }
            >
              Popularity{" "}
              {/* Här använder vi && (conditional rendering) — vi visar pilen
                  BARA om vi sorterar på just den här kolumnen */}
              {sortType.startsWith("popularity") &&
                (sortType.endsWith("inc") ? "↓" : "↑")}
            </th>
            <th
              onClick={() =>
                setSortType(sortType === "name-inc" ? "name-dec" : "name-inc")
              }
            >
              Name{" "}
              {sortType.startsWith("name") &&
                (sortType.endsWith("inc") ? "↓" : "↑")}
            </th>
            <th
              onClick={() =>
                setSortType(sortType === "year-inc" ? "year-dec" : "year-inc")
              }
            >
              Year{" "}
              {sortType.startsWith("year") &&
                (sortType.endsWith("inc") ? "↓" : "↑")}
            </th>
            <th>Creator</th>
            <th>Paradigm</th>
          </tr>
        </thead>

        <tbody>
          {/* Här är kärnan! Vi använder .map() för att rendera en rad per språk.
              key={lang.id} är obligatoriskt — det hjälper React hålla koll på
              vilka rader som lagts till, ändrats eller tagits bort. */}
          {processedLanguages.map((lang) => (
            <ProgrammingLanguageRow key={lang.id} language={lang} />
          ))}
        </tbody>
      </table>
    </div>
  );
}

// En liten komponent för varje rad i tabellen.
// Vi destructurar props direkt: { language: { name, year, ... } }
// Det betyder "ta ut language från props, och plocka sedan ut name, year, osv."
function ProgrammingLanguageRow({
  language: { name, year, creator, paradigm, popularity },
}) {
  return (
    <tr>
      <td>{popularity}</td>
      <td>{name}</td>
      <td>{year}</td>
      <td>{creator}</td>
      <td>{paradigm}</td>
    </tr>
  );
}

// Filter-komponenten — här kan användaren skriva in sökord, välja år, osv.
// Vi tar emot filter (det nuvarande filtret) och setFilter (funktionen för att ändra det)
// som props från föräldern (ProgrammingLanguageList).
function ProgrammingLanguageFilter({ filter, setFilter }) {
  // En generell onChange-handler som funkar för alla textfält.
  // event.target.name = fältets namn (t.ex. "from-year")
  // event.target.value = det användaren skrev in
  // Vi sprider (...prev) det gamla filtret och skriver över just det fältet.
  const onChange = (event) => {
    setFilter((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  // Specialhantering för paradigm-checkboxarna.
  // Om paradigmet redan är "ignorerat" tar vi bort det (visa det igen).
  // Annars lägger vi till det i listan (dölj det).
  const updateParadigms = (event) => {
    const paradigm = event.target.name;
    setFilter((prev) => {
      if (prev.ignoredParadigms.includes(paradigm)) {
        // Paradigmet var ignorerat — vi tar bort det från listan
        return {
          ...prev,
          ignoredParadigms: prev.ignoredParadigms.filter(
            (all) => all !== paradigm,
          ),
        };
      } else {
        // Paradigmet var inte ignorerat — vi lägger till det
        return {
          ...prev,
          ignoredParadigms: [...prev.ignoredParadigms, paradigm],
        };
      }
    });
  };

  return (
    <article className="filter-box">
      <div>
        <label>Year</label>
        <div className="input-span">
          <input
            value={filter["from-year"]}
            name="from-year"
            placeholder="From"
            type="number"
            onChange={onChange}
          />
          <span>-</span>
          <input
            value={filter["to-year"]}
            name="to-year"
            placeholder="To"
            type="number"
            onChange={onChange}
          />
        </div>
      </div>

      <div>
        <label>Popularity</label>
        <div className="input-span">
          <input
            value={filter["from-popularity"]}
            name="from-popularity"
            placeholder="Min"
            type="number"
            onChange={onChange}
          />
          <span>-</span>
          <input
            value={filter["to-popularity"]}
            name="to-popularity"
            placeholder="Max"
            type="number"
            onChange={onChange}
          />
        </div>
      </div>

      <div>
        <label>Name</label>
        <input
          value={filter["name"]}
          name="name"
          placeholder="Search by name..."
          type="text"
          onChange={onChange}
        />
      </div>

      <div>
        <label>Creator</label>
        <input
          value={filter["creator"]}
          name="creator"
          placeholder="Search by creator..."
          type="text"
          onChange={onChange}
        />
      </div>

      <div>
        <label>Paradigms</label>
        {/* Vi mappar över alla unika paradigm och renderar en checkbox för varje.
            key={paradigm} — vi använder paradigmnamnet som key (det är unikt).
            checked — checkboxen är ikryssad om paradigmet INTE finns i ignoredParadigms */}
        {paradigms.map((paradigm) => (
          <div key={paradigm}>
            <label>{paradigm}</label>
            <input
              checked={!filter.ignoredParadigms.includes(paradigm)}
              name={paradigm}
              type="checkbox"
              onChange={updateParadigms}
            />
          </div>
        ))}
      </div>
    </article>
  );
}

export default ProgrammingLanguageList;
