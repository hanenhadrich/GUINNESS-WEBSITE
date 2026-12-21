
import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

import {
  FaLaptop,
  FaBookOpen,
  FaUsers,
  FaArrowRight,
  FaCheckCircle
} from 'react-icons/fa';

// Importation de ta propre image
import accueil from "../../assets/entre.jpg";
import imageAccueil from "../../assets/accueil.jpg";
import imageSalle from "../../assets/salle.jpg";

const HomePage = () => {
  return (
    <div className="home-page">

      {/* HERO SECTION */}
      <section
        className="home-hero"
        style={{
          backgroundImage: `linear-gradient(
            90deg,
            rgba(10, 35, 110, 0.88),
            rgba(10, 35, 110, 0.30)
          ), url(${accueil})`
        }}
      >
        <Container>
          <Row className="align-items-center">
            <Col lg={8}>
              <span className="home-tag">GUINNESS COWORKING SPACE</span>

              <h1 className="home-title">
                Votre espace.
                <br />
                Vos idées.
                <br />
                <span>Votre réussite.</span>
              </h1>

              <p className="home-description">
                Un environnement moderne et inspirant pour travailler,
                étudier, créer et développer vos projets.
              </p>

              <div className="d-flex flex-wrap gap-3">
                <Button
                  as={Link}
                  to="/espaces"
                  className="home-primary-btn"
                >
                  Découvrir nos espaces <FaArrowRight className="ms-2" />
                </Button>

                <Button
                  as={Link}
                  to="/contact"
                  variant="outline-light"
                  className="home-secondary-btn"
                >
                  Nous contacter
                </Button>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* INTRODUCTION */}
      <section className="home-intro py-5">
        <Container className="py-lg-5">
          <Row className="align-items-center g-5">
            <Col lg={6}>
              <img
                // src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1000&q=85"
                src={imageAccueil}
                alt="Espace de travail moderne"
                className="home-intro-image"
              />
            </Col>

            <Col lg={6}>
              <span className="home-section-label">BIENVENUE CHEZ GUINNESS</span>

              <h2 className="home-section-title">
                Bien plus qu'un espace de travail
              </h2>

              <p className="text-muted lh-lg">
                Guinness Coworking Space vous accueille dans un cadre
                convivial et professionnel, pensé pour favoriser la
                concentration, la créativité et les échanges.
              </p>

              <p className="text-muted lh-lg">
                Que vous soyez professionnel, étudiant ou entrepreneur,
                profitez d'un environnement adapté à vos ambitions.
              </p>

              <Button
                as={Link}
                to="/about"
                className="home-outline-btn mt-3"
              >
                En savoir plus <FaArrowRight className="ms-2" />
              </Button>
            </Col>
          </Row>
        </Container>
      </section>

      {/* SPACES */}
      <section className="home-spaces py-5">
        <Container className="py-lg-4">
          <div className="text-center mb-5">
            <span className="home-section-label">NOS ESPACES</span>
            <h2 className="home-section-title">
              Un espace adapté à vos besoins
            </h2>
            <p className="text-muted">
              Découvrez les possibilités offertes par Guinness.
            </p>
          </div>

          <Row className="g-4">
            <Col md={4}>
              <div className="home-space-card">
                <div className="home-space-icon"><FaLaptop /></div>
                <h4>Espace Coworking</h4>
                <p>
                  Un cadre professionnel pour travailler et développer
                  vos projets.
                </p>
              </div>
            </Col>

            <Col md={4}>
              <div className="home-space-card">
                <div className="home-space-icon"><FaBookOpen /></div>
                <h4>Espace Étude</h4>
                <p>
                  Un environnement calme pour apprendre et se concentrer.
                </p>
              </div>
            </Col>

            <Col md={4}>
              <div className="home-space-card">
                <div className="home-space-icon"><FaUsers /></div>
                <h4>Salle de réunion</h4>
                <p>
                  Un espace pour échanger, collaborer et organiser
                  vos réunions.
                </p>
              </div>
            </Col>
          </Row>

          <div className="text-center mt-5">
            <Button as={Link} to="/espaces" className="home-primary-btn">
              Voir tous nos espaces <FaArrowRight className="ms-2" />
            </Button>
          </div>
        </Container>
      </section>

      {/* BENEFITS */}
      <section className="home-benefits py-5">
        <Container className="py-lg-4">
          <Row className="align-items-center g-5">
            <Col lg={6}>
              <span className="home-section-label">POURQUOI GUINNESS ?</span>
              <h2 className="home-section-title">
                Un environnement qui vous inspire
              </h2>

              <p className="text-muted lh-lg">
                Nous souhaitons vous offrir un cadre agréable pour
                avancer dans vos activités et atteindre vos objectifs.
              </p>

              <ul className="home-benefit-list">
                <li><FaCheckCircle /> Un environnement professionnel</li>
                <li><FaCheckCircle /> Des espaces adaptés à vos besoins</li>
                <li><FaCheckCircle /> Une atmosphère conviviale</li>
                <li><FaCheckCircle /> Des formules selon vos besoins</li>
              </ul>
            </Col>

            <Col lg={6}>
              <img
                // src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=85"
                src={imageSalle}
                alt="Espace coworking lumineux"
                className="home-benefits-image"
              />
            </Col>
          </Row>
        </Container>
      </section>

      {/* CALL TO ACTION */}
      <section className="home-cta py-5">
        <Container className="text-center py-4">
          <h2>Prêt à découvrir Guinness Coworking Space ?</h2>
          <p>
            Contactez-nous pour découvrir nos espaces et nos formules.
          </p>
          <Button as={Link} to="/contact" className="home-cta-btn">
            Contactez-nous <FaArrowRight className="ms-2" />
          </Button>
        </Container>
      </section>

    </div>
  );
};

export default HomePage;
