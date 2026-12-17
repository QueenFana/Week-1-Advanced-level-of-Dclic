import Formation  from "./composants/Formation";
import Programme from "./composants/Programme";
import Promotion from "./composants/Promotion";

const programmes = [
  {
    id: 1,
    titre: "Développement Web Niveau Débutant",
    duree: "3 mois",
    description: "Créer des sites et des applications avec HTML, CSS et JavaScript.",
  },
  {
    id: 2,
    titre: "Développement Web Niveau Intermédiaire",
    duree: "3 mois",
    description: "Concevoir des sites avec du backend en php.",
  },
  {
    id: 3,
    titre: "Développement Web Niveau Avancé",
    duree: "3 mois",
    description: "Concevoir une application web complète en React et Laravel.",
  },
];

function App() {
  return (
    <main>
      <header className="banniere">
        <Promotion />
        <Promotion nom="Amina" />
      </header>

      <section>
        <h2>Nos formations</h2>
        <div className="grille">
          <Formation titre="Développement Web Niveau Débutant" description="Apprenez HTML, CSS, JS avec D-CLIC" />
          <Formation titre="Développement Web Niveau Intermédiaire" description="Concevoir des sites avec du backend en php." />
        </div>
      </section>

      <section>
        <h2>Nos programmes</h2>
        <div className="grille">
          {programmes.map((programme) => (
            <Programme
              key={programme.id}
              titre={programme.titre}
              duree={programme.duree}
              description={programme.description}
            />
          ))}
        </div>
      </section>
    </main>
  );
}

export default App;