import ReactDOM from 'react-dom/client';
import "./style.css"

import Navbar from './components/Navbar';
import Catagories from './components/Catagories';
import Salesimg from './components/Salesimg';
import Recomented from './components/Recomented';
import Topics from './components/Topics';
import Popular from './components/Popular';
import Footer from './components/Footer';

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
    <div>
        <Navbar></Navbar>
        <Catagories></Catagories>
        <Salesimg></Salesimg>
        <Recomented></Recomented>
        <Topics></Topics>
        <Popular></Popular>
        <Footer></Footer>
    </div>
);
