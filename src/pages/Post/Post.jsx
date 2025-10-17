import './Post.css';
import {useParams} from 'react-router-dom';

function Post() {
    const {id} = useParams();
    return (
        <>
            <h2>{id}</h2>
        </>
    );
}

export default Post;