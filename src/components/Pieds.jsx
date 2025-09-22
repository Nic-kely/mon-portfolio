import { useState } from 'react'
import { FaFacebook, FaEnvelope, FaPhone } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Pieds.css";

const Pied = () => {
    const [nom, setNom] = useState('')
    const [mail, setMail] = useState('')
    const [message, setMessage] = useState('')
    // const [afficheAnnuller, setAfficheAnnuller] = useState(false)
  return (
    <footer className="pt-4 pb-3 mt-5" id="piedpg">
      <div className="container">
        <div className="row">
          {/* Logo et nom à gauche */}
          <div className="col-md-4 mb-4">
            <img
              src="/logo.png"
              alt="Logo Fianara"
              style={{ height: "80px" }}
              className="me-2"
            />
            <span className="h5 align-middle text-white">
              Fianara Location-Engins
            </span>
          </div>

          {/* Formulaire de contact */}
          <div id="contact" className="col-md-4 mb-4 my-5">
            <form
              action="mailto:fianara@locationengins.com"
              method="POST"
              encType="text/plain" 
            >
              <div className="mb-3 conctact">
                <input
                  type="text"
                  name="nom"
                  placeholder="Votre nom"
                  className="form-control"
                  value={nom}
                  onChange={e => setNom(e.target.value)}
                  required
                />
              </div>
              <div className="mb-3 conctact">
                <input
                  type="email"
                  name="email"
                  placeholder="Votre email"
                  className="form-control"
                  value={mail}
                  onChange={e => setMail(e.target.value)}
                  required
                />
              </div>
              <div className="mb-3 conctact">
                <textarea
                  name="message"
                  placeholder="Votre message"
                  className="form-control"
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  rows="2"
                  required
                ></textarea>
              </div>
              <div className="d-flex justify-content-end mt-3">
                {(nom!='' || mail!='' || message!='') && (
                  <button type="reset" className="btn btn-danger btn-sm me-2"
                  onClick={()=>{
                    setNom('');
                    setMail('');
                    setMessage('');
                  }}>
                  Annuler
                </button>
                )}
                <button type="submit" className="btn btn-warning btn-sm">
                  Envoyer
                </button>
              </div>
            </form>
          </div>

          {/* Infos contact */}
          <div className="col-md-4 mb-4 text-white">
            <div className="mb-2">
              <FaFacebook className="me-2" />
              <a
                href="https://facebook.com/locationengins"
                target="_blank"
                rel="noreferrer"
                className="text-white"
              >
                Fianara Location-engins
              </a>
            </div>
            <div className="mb-2">
              <FaEnvelope className="me-2" />
              <a
                href="mailto:fianara@locationengins.com"
                className="text-white"
              >
                fianara@locationengins.com
              </a>
            </div>
            <div>
              <FaPhone className="me-2" /> +261 34 52 185 51
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center text-white pt-3">
          <small>
            © {new Date().getFullYear()} Fianara Location des engins.
          </small>
        </div>
      </div>
    </footer>
  );
};

export default Pied;
