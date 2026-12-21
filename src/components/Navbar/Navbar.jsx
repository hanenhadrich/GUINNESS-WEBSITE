
import { NavLink } from 'react-router-dom';

import {
  Container,
  Nav,
  Navbar as BootstrapNavbar,
  Button
} from 'react-bootstrap';

import logo from '../../assets/GN.ico';

const Navbar = () => {
  return (
    <BootstrapNavbar
      expand="lg"
      className="premium-navbar"
      sticky="top"
    >
      <Container>

        {/* LOGO ET IDENTITÉ */}
        <BootstrapNavbar.Brand
          as={NavLink}
          to="/"
          className="brand-logo"
        >
          <img
            src={logo}
            alt="Guinness Coworking Space"
            className="brand-image"
          />

          <span className="brand-text">
            <span className="brand-name">
              GUINNESS
            </span>

            <span className="brand-subtitle">
              COWORKING SPACE
            </span>
          </span>
        </BootstrapNavbar.Brand>

        {/* MENU MOBILE */}
        <BootstrapNavbar.Toggle
          aria-controls="main-navbar"
          aria-label="Ouvrir ou fermer le menu de navigation"
        />

        <BootstrapNavbar.Collapse id="main-navbar">

          {/* LIENS DE NAVIGATION */}
          <Nav className="ms-auto align-items-lg-center gap-lg-2">

            <Nav.Link as={NavLink} to="/" end>
              Accueil
            </Nav.Link>

            <Nav.Link as={NavLink} to="/about">
              À propos
            </Nav.Link>

            <Nav.Link as={NavLink} to="/espaces">
              Nos espaces
            </Nav.Link>

            <Nav.Link as={NavLink} to="/abonnement">
              Tarifs
            </Nav.Link>

            <Button
              as={NavLink}
              to="/contact"
              className="navbar-contact-btn ms-lg-3"
            >
              Contactez-nous
            </Button>

          </Nav>
        </BootstrapNavbar.Collapse>

      </Container>
    </BootstrapNavbar>
  );
};

export default Navbar;
