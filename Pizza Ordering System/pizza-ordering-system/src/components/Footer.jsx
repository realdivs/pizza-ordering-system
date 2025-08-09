import InstagramIcon from '@mui/icons-material/Instagram';
import FacebookIcon from '@mui/icons-material/Facebook';    
import TwitterIcon from '@mui/icons-material/Twitter';
import '../styles/Footer.css';

const Footer = () => {
  return (
    <div className="footer">
        <div className='socialMedia'>
            <InstagramIcon />
            <FacebookIcon />
            <TwitterIcon />
        </div>
        <p>&copy; 2025 Divi's Pizzeria. All rights reserved. | divipizzeria.com</p>
        <p>Terms of Service | Privacy Policy</p>
    </div>
  )
}

export default Footer
