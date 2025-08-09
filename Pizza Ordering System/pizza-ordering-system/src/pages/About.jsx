import MultiplePizzas from "../assets/multiplePizzas.jpeg";
import "../styles/About.css";

const About = () => {
  return (
    <div className="about">
      <div
        className="aboutTop"
        style={{
          backgroundImage: `url(${
            MultiplePizzas
          })`,
        }}
      ></div>
      <div className="aboutBottom">
        <h1>About Us</h1>
        <p>
          Welcome to our pizza ordering system! We are dedicated to bringing you
          the best pizza experience right at your fingertips. Our platform
          allows you to easily browse our menu, customize your pizzas, and place
          orders for delivery or pickup.
        </p>
        <p>
          Whether you're a fan of classic Margherita or adventurous with our
          gourmet options, we have something for everyone. Thank you for choosing
          us for your pizza cravings!
          We look forward to serving you delicious pizzas made with love and
          quality ingredients.
          <br />
          <br />
          What are you waiting for? Order now and enjoy a slice of happiness!
          <hr />
          Crafted with Love❤️ in Hyderabad, India
        </p>
      </div>
    </div>
  );
};

export default About;
