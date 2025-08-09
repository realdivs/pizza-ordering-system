import { Link } from "react-router-dom";
import BannerImage from '../assets/pizza.jpeg'
import '../styles/Home.css';

const Home = () => {
    return (
        <div className="home" style = {{backgroundImage: `url(${BannerImage})`}}>
            <div className="headerContainer"> 
                <h1>Divi's Pizzeria</h1>
                <p>PIZZA TO FULFILL ANY CRAVING!!</p>
                <Link to="/menu">
                <button>ORDER NOW</button>
                </Link>
            </div>
        </div>
    );
}

export default Home;