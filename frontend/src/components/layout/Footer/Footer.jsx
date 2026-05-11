import { Link } from 'react-router-dom';
import logo from '../../../assets/images/aa.png';
import visa from '../../../assets/images/visa.svg';
import mastercard from '../../../assets/images/m.svg';
import paypal from '../../../assets/images/p.svg';
import insta from '../../../assets/images/insta1.svg';
import fb from '../../../assets/images/fb1.svg';
import linkedin from '../../../assets/images/linkedin1.svg';
import gmail from '../../../assets/images/gmail1.svg';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer-modern">
      <div className="footer-top">
        <div className="footer-container">
          {/* Brand Column */}
          <div className="footer-col footer-brand">
            <Link to="/" className="footer-logo-modern">
              <img src={logo} alt="Rintigo Logo" className="footer-logo-img" />
            </Link>
            <p className="footer-description">
              Rentigo est votre partenaire de confiance pour la location de voitures au Maroc.
              Une flotte moderne, des prix transparents et un service client exceptionnel pour
              tous vos besoins de déplacement.
            </p>
            <div className="footer-social-links">
              <img src={insta} alt="insta" className="insta-icon" />
              <img src={fb} alt="fb" className="fb-icon" />
              <img src={linkedin} alt="linkedin" className="linkedin-icon" />
              <img src={gmail} alt="gmail" className='gmail-icon' />

            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-col">
            <h4 className="footer-title">Explorer</h4>
            <ul className="footer-menu">
              <li><Link to="/cars">Nos Voitures</Link></li>
              <li><Link to="/">Agences</Link></li>
              <li><Link to="/">Offres Spéciales</Link></li>
              <li><Link to="/">Comment ça marche</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div className="footer-col">
            <h4 className="footer-title">Support</h4>
            <ul className="footer-menu">
              <li><Link to="/">Aide & FAQ</Link></li>
              <li><Link to="/">Contactez-nous</Link></li>
              <li><Link to="/">Conditions d'utilisation</Link></li>
              <li><Link to="/">Politique de confidentialité</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="footer-col newsletter-col">
            <h4 className="footer-title">Newsletter</h4>
            <p className="newsletter-text">Abonnez-vous pour recevoir nos dernières offres.</p>
            <form className="footer-newsletter-form" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Votre email" className="newsletter-input" />
              <button type="submit" className="newsletter-btn">S'abonner</button>
            </form>
          </div>
        </div>
      </div>

      <div className="footer-bottom-modern">
        <div className="footer-container">
          <p className="footer-copyright">
            &copy; {new Date().getFullYear()} Rentigo. Tous droits réservés.
          </p>
          <div className="footer-payments">
            <img src={visa} alt="Visa" className="payment-icon" />
            <img src={paypal} alt="Paypal" className="payment-icon" />
            <img src={mastercard} alt="Mastercard" className="payment-icon" />

          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
