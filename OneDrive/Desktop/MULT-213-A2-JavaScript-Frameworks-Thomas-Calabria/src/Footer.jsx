import './Footer.css';

export function Footer(props) {
    return (
         //Left the default copyright text since the assignment said to do so
        <footer>
            <p>{props.message}</p>
            <p>Copyright © 2023 My Website. All rights reserved.</p> 
        </footer>
    );
}