import './App.css'
import {Route, Routes} from 'react-router-dom';
import Home from './pages/Home/Home.jsx';

function App() {
    return (
        <div className="page-container">
            <Routes>
                <Route path="/" element={<Home/>}/>
            </Routes>
        </div>
    )
}

export default App
