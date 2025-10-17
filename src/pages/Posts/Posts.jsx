import './Posts.css';
import {useParams} from 'react-router-dom';

function Posts() {
    const {id} = useParams();
    return (
        <>
            <h2>hi {id}</h2>
        </>
    );
}

export default Posts;