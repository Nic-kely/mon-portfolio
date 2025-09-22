import Menu from "../components/Menu";
import './Acceuil.css';
const Acceuil = () => {

  function Salutation() {
    const heure = new Date().getHours();
    const salut = heure < 18 ? 'Bonjour' : 'Bonsoir';
    return <span>{salut}</span>;
  }
  const telecharger = () =>{
    // telecharger
  }
    return(
      <>
        <div className="d-flex">
          <Menu />
          <div className="flex-group vw-100 p-3"  style={{margin:"50px"}}>
            <div className="contenu">
              <h1><Salutation /> cher visiteur</h1>
              <h3>Mille merci pour votre curiosité</h3>
              <p>
                Si vous voulez avoir mon curriculum vitae,
                <br />
                veuillez cliquer ce bouton
              </p>
              <button  className="btn1" onClick={telecharger}>
                Télécharger CV
              </button>
            </div>
          </div>
        </div>
      </>
    );
};
export default Acceuil;