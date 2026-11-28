 import Navigation from "../components/Navigation/Navigation";
 import Section from "../components/Section/Section";
 import Cartes from "../components/Cartes/Cartes";
 import Footer from "../components/Footer/Footer";
 function Acceuil() {
    return ( 
        <div className="page">
          <Navigation />
          <main className="page-content">
            <Section />
            <Cartes />
          </main>
          <Footer />
        </div>
     );
}

export default Acceuil;