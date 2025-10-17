import './App.css'
import logo from './assets/logo-white.png'
import {Route, Routes} from 'react-router-dom';
import Home from './pages/Home/Home.jsx';
import Post from './pages/Post/Post.jsx';
import AllPosts from './pages/AllPosts/AllPosts.jsx';
import NotFound from './pages/NotFound/NotFound.jsx';

function App() {
    return (
        <div className="page-container">
            <Routes>
                <Route path="/" element={<Home/>}/>
                <Route path="/post" element={<Post/>}/>
                <Route path="/all-posts" element={<AllPosts/>}/>
                <Route path="/404" element={<NotFound/>}/>
            </Routes>
            <img src={logo} alt="Company logo"/>
            <h1>Begin hier met het maken van jouw blog-applicatie!</h1>
        </div>
    )
}

export default App
