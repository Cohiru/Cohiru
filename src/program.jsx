import "./index.css";

import cssLogo from "./assets/css.svg";
import htmlLogo from "./assets/html.svg";
import flutterLogo from "./assets/flutter.svg";
import dartLogo from "./assets/dart.svg";
import reactLogo from "./assets/react.svg";
import jsLogo from "./assets/javascript.svg";

function Program() {
  return (
    <div>
  
      <nav className="navbar">
        <h1 className="logo">COHIRU</h1>
        <ul>
          <li><a href="/home">Home</a></li>
          <li><a href="/program">Program</a></li>
        </ul>
      </nav>

      
      <section id="program" className="program">
        <h2>Learned</h2>
        <p>
          Inilah hal-hal tentang perkodingan yang telah ku pelajari antara lain
          HTML, CSS, JavaScript, Flutter, Dart, dan React.
        </p>

      
        <div className="logo-slider">
          <div className="logo-track">
          
            <img src={htmlLogo} alt="HTML" />
            <img src={cssLogo} alt="CSS" />
            <img src={jsLogo} alt="JavaScript" />
            <img src={flutterLogo} alt="Flutter" />
            <img src={dartLogo} alt="Dart" />
            <img src={reactLogo} alt="React" />

            <img src={htmlLogo} alt="HTML" />
            <img src={cssLogo} alt="CSS" />
            <img src={jsLogo} alt="JavaScript" />
            <img src={flutterLogo} alt="Flutter" />
            <img src={dartLogo} alt="Dart" />
            <img src={reactLogo} alt="React" />

            <img src={htmlLogo} alt="HTML" />
            <img src={cssLogo} alt="CSS" />
            <img src={jsLogo} alt="JavaScript" />
            <img src={flutterLogo} alt="Flutter" />
            <img src={dartLogo} alt="Dart" />
            <img src={reactLogo} alt="React" />

            <img src={htmlLogo} alt="HTML" />
            <img src={cssLogo} alt="CSS" />
            <img src={jsLogo} alt="JavaScript" />
            <img src={flutterLogo} alt="Flutter" />
            <img src={dartLogo} alt="Dart" />
            <img src={reactLogo} alt="React" />
          </div>
        </div>
      </section>
    </div>
  );
}

export default Program;
