import './App.css'
import logo from './assets/logo-white.png'
import {Route, Routes} from 'react-router-dom';
import Home from './pages/Home/Home.jsx';

function App() {
    return (
        <div className="page-container">
            {/*<Routes>
                <Route path="/" element={<Home/>}/>
            </Routes>*/}
            <img src={logo} alt="Company logo"/>
            <h1>Begin hier met het maken van jouw blog-applicatie!</h1>
        </div>
    )
}

export default App
