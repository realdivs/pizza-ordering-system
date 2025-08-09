import PizzaLeft from '../assets/pizzaLeft.jpg'
import '../styles/Contact.css'

const Contact = () => {
  return (
    <div className="contact">
      <div className="leftSide" style={{backgroundImage : `url(${PizzaLeft})`}}></div>
      <div className="rightSide">
        <h1>Contact Us</h1>
        <form id="contact-form" method="POST">
          <label htmlFor="name">Full Name</label>
          <input type="text" name="name" required  placeholder='Enter Full Name...'/>

          <label htmlFor="email">Email</label>
          <input type="email" name="email" required placeholder='Enter Email...'/>

          <label htmlFor="message">Message</label>
          <textarea name="message" rows="5" required placeholder='Enter Message...'></textarea>

          <button type="submit">Send Message</button>
        </form>
      </div>
    </div>
  )
}

export default Contact
