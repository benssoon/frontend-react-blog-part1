import './App.css'
import logo from './assets/logo-medium.png'
import {Link, NavLink, Route, Routes} from 'react-router-dom';
import Home from './pages/Home/Home.jsx';
import NewPost from './pages/NewPost/NewPost.jsx';
import Posts from './pages/Posts/Posts.jsx';
import NotFound from './pages/NotFound/NotFound.jsx';
import Post from './pages/Post/Post.jsx';

function App() {
    return (
        <>
            <nav className="navBar">
                <img src={logo} alt="Company logo"/>
                <ul className="navBar-links">
                    <li><NavLink
                        className={ ( {isActive} ) => isActive ? 'active-menu-link' : 'default-menu-link'}
                        to="/">
                        Home
                    </NavLink></li>
                    <li><NavLink
                        className={ ( {isActive} ) => isActive ? 'active-menu-link' : 'default-menu-link'}
                        to="/post">
                        Nieuwe post maken
                    </NavLink></li>
                    <li><NavLink
                        className={ ( {isActive} ) => isActive ? 'active-menu-link' : 'default-menu-link'}
                        to="/posts">
                        Alle posts</NavLink></li>
                </ul>
            </nav>
            <div className="page-container">
                <Routes>
                    <Route path="/" element={<Home/>}/>
                    <Route path="/post" element={<NewPost/>}/>
                    <Route path="/posts" element={<Posts/>}/>
                    <Route path="/posts/:id" element={<Post/>}/>
                    <Route path="/404" element={<NotFound/>}/>
                </Routes>
            </div>
        </>
    );
}

export default App;