import "./index.css";

function Home() {
  return (
    <div>
      <nav className="navbar">
        <h1 className="logo">COHIRU</h1>
        <ul>
          <li><a href="/home">Home</a></li>
          <li><a href="/program">Program</a></li>
        </ul>
      </nav>

      <header className="me">
        <h2>
          Whatsup, im <span className="me2">Choky</span>
        </h2>
        <p>
          Nama saya <span className="me3">Choky</span> dan saya adalah pemula di dunia perkodingan, saya tertarik akan dunia
          perkodingan karena cita-cita saya bisa membuat website atau aplikasi yang dikenal
          masyarakat dan bisa membantu masyarakat dengan karya saya
        </p>
      </header>
    </div>
  );
}

export default Home;
