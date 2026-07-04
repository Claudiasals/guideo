import Layout from "../components/Layout";
import Card from "../components/Card";
import Button from "../components/Button";

function Dashboard() {

  const progress = 35;
  const mistakesCount = 8;

  const chapters = [
    { id: 1, title: "Segnali stradali", status: "completed" },
    { id: 2, title: "Precedenze", status: "completed" },
    { id: 3, title: "Limiti di velocità", status: "active" },
    { id: 4, title: "Sorpasso", status: "locked" },
    { id: 5, title: "Esame finale", status: "locked" },
  ];

  return (
    <Layout>
      <div>
        <header>
          <h1>Welcome to your Dashboard</h1>
        </header>
        <main>
          <section>
            {/* Road to Driver */}

            {chapters.map((chapter) => (
              <div key={chapter.id}>
                <Button>{chapter.id}</Button>
                <span>{chapter.title}</span>
              </div>
            ))}

          </section>
          <aside>
            <Card>
              <h3>Progressi</h3>
              <p>{progress}0% completato</p>

              <div className="h-3 rounded-full bg-slate-200">
                <div
                  className="h-3 rounded-full bg-gradient-to-r from-blue-500 via-violet-500 to-fuchsia-500"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>

            </Card>

            <Card>
              <h3>Errori da ripassare</h3>
              <p>{mistakesCount} domande</p>
              <button>Ripassa errori</button>
            </Card>

            <Card>
              <h3>Simulazione esame</h3>
              <p>Testa le tue conoscenze</p>
              <button>Start</button>
            </Card>
          </aside>

        </main>
      </div>


    </Layout>
  );
}

export default Dashboard;