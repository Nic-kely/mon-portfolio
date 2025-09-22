import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import ReactDOM from 'react-dom/client';
import { Routes, Route, BrowserRouter } from 'react-router-dom';
import Acceuil from './pages/Acceuil';
// import Profile from './pages/profile';
// import Formation from './pages/formation';
// import Experience from './pages/experience';
// import Contact from './pages/contact';
// import Competence from './pages/comptence';

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Acceuil />} />
        {/* <Route path="/profile" element={<Profile />} /> */}
        {/* <Route path="/formation" element={<Formation />} /> */}
        {/* <Route path="/competence" element={< Competence/>} /> */}
        {/* <Route path="/experience" element={< Experience />} /> */}
        {/* <Route path="/contact" element={< Contact />} /> */}
        <Route path="*" element={<div>pas de page </div>} />
      </Routes>
    </BrowserRouter>
);

