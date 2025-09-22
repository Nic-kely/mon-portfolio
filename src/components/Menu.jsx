import './Menu.css';
import {
    FaHome,
    FaUser,
    FaGraduationCap,
    FaTools,
    FaBriefcase,
} from "react-icons/fa";
import { MdContactMail } from "react-icons/md"

const Menu = () => {
    return(
        <nav className="navbar" style={{backgroundColor:"teal"}}>
            <ul className="nav d-flex flex-column align-items-left  vh-100">
                <li className="nav-item">
                    <a className="nav-link text-white d-flex" href="#">
                        <i className="icon" title="Acceuil"><FaHome size={20}/></i>
                        <span className="lien">Acceuil</span>
                    </a>
                </li>
                <li className="nav-item">
                    <a className="nav-link text-white d-flex" href="#">
                        <i className="icon" title="Profile"><FaUser /></i>
                        <span className="lien">Profile</span>
                    </a>
                </li>
                <li className="nav-item">
                    <a className="nav-link text-white d-flex" href="#">
                        <i className="icon" title="Formations"><FaGraduationCap /></i>
                        <span className="lien">Formations</span>
                    </a>
                </li>
                <li className="nav-item">
                    <a className="nav-link text-white d-flex" href="#">
                        <i className="icon" title="Comptences"><FaTools /></i>
                        <span className="lien">Comptences</span>
                    </a>
                </li>
                <li className="nav-item">
                    <a className="nav-link text-white d-flex" href="#">
                        <i className="icon" title="Experiences"><FaBriefcase /></i>
                        <span className="lien">Experiences</span>
                    </a>
                </li>
                <li className="nav-item mt-auto">
                    <a className="nav-link text-white d-flex" href="#">
                        <i className="icon" title="Contact"><MdContactMail /></i>
                        <span className="lien">Contact</span>
                    </a>
                </li>
            </ul>
        </nav>
    );
};
export default Menu;