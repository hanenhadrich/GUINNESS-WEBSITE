
import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import {
  FaFacebookF,
  FaInstagram,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaArrowRight
} from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="premium-footer">
      <Container className="py-5">
        <Row className="g-5">

          <Col lg={4}>
            <h3 className="footer-brand">
              GUINNESS
              <span>COWORKING SPACE</span>
            </h3>

            <p className="footer-description">
              Un espace moderne et convivial dédié au travail,
              aux études et au développement de vos projets.
            </p>

            <div className="footer-socials">
              <a href="#" aria-label="Facebook"><FaFacebookF /></a>
              <a href="#" aria-label="Instagram"><FaInstagram /></a>
            </div>
          </Col>

          <Col sm={6} lg={2}>
            <h5>Navigation</h5>
            <ul className="footer-links">
              <li><Link to="/">Accueil</Link></li>
              <li><Link to="/about">À propos</Link></li>
              <li><Link to="/espaces">Nos espaces</Link></li>
              <li><Link to="/abonnement">Tarifs</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </Col>

          <Col sm={6} lg={3}>
            <h5>Nos services</h5>
            <ul className="footer-links">
              <li><Link to="/espaces">Espace Coworking</Link></li>
              <li><Link to="/espaces">Espace Étude</Link></li>
              <li><Link to="/espaces">Salle de réunion</Link></li>
              <li><Link to="/abonnement">Abonnements</Link></li>
            </ul>
          </Col>

          <Col lg={3}>
            <h5>Contact</h5>

            <p className="footer-contact">
              <FaMapMarkerAlt /> Avenue Majida Boulila, en face de la Faculté de Médecine
            </p>
            <p className="footer-contact">
              <FaPhoneAlt /> +216 20 183 103
            </p>
            <p className="footer-contact">
              <FaEnvelope /> guinnesscoworkingspace@gmail.com
            </p>

            <Link to="/contact" className="footer-contact-link">
              Nous contacter <FaArrowRight />
            </Link>
          </Col>

        </Row>

        <hr className="footer-divider" />

        <div className="footer-bottom">
          © {new Date().getFullYear()} Guinness Coworking Space |
          Tous droits réservés | Réalisé par <strong>Hanen Riguen</strong>.

          
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
