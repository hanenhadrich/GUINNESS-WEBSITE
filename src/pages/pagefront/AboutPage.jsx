
import { Container, Row, Col } from 'react-bootstrap';
import {
  FaBullseye,
  FaEye,
  FaHandshake,
  FaCheckCircle
} from 'react-icons/fa';
import { Link } from 'react-router-dom';
import imageSalle from '../../assets/salle.jpg';
import aboutHero from '../../assets/about1.jpg';

const AboutPage = () => {
  return (
    <div className="about-page">

      <section
        className="about-hero"
        style={{ backgroundImage: `linear-gradient(110deg, rgba(9, 19, 42, .96), rgba(16, 29, 58, .76)), url(${aboutHero})` }}
      >
        <Container>
          <span>QUI SOMMES-NOUS ?</span>
          <h1>À propos de Guinness</h1>
          <p>
            Un lieu où le travail, le partage et les idées prennent vie.
          </p>
        </Container>
      </section>

      <section className="py-5">
        <Container className="py-lg-5">
          <Row className="align-items-center g-5">
            <Col lg={6}>
              <img
                src={imageSalle}
                alt="Intérieur d'un espace de coworking"
                className="about-image"
              />
            </Col>

            <Col lg={6}>
              <span className="about-label">NOTRE HISTOIRE</span>
              <h2>Un espace pensé pour vos ambitions</h2>
              <p>
                Guinness Coworking Space est un espace dédié aux
                professionnels, aux étudiants et aux entrepreneurs.
              </p>
              <p>
                Notre objectif est de proposer un environnement accueillant
                et fonctionnel, dans lequel chacun peut travailler,
                apprendre et développer ses projets.
              </p>
              <ul className="about-list">
                <li><FaCheckCircle /> Un cadre professionnel</li>
                <li><FaCheckCircle /> Un environnement convivial</li>
                <li><FaCheckCircle /> Des espaces adaptés à différents besoins</li>
              </ul>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="about-values py-5">
        <Container className="py-lg-4">
          <div className="text-center mb-5">
            <span className="about-label">NOTRE ENGAGEMENT</span>
            <h2>Notre vision et nos valeurs</h2>
          </div>

          <Row className="g-4">
            <Col md={4}>
              <div className="about-value-card">
                <FaBullseye />
                <h4>Notre mission</h4>
                <p>
                  Offrir un cadre adapté au travail, aux études et
                  au développement des projets.
                </p>
              </div>
            </Col>

            <Col md={4}>
              <div className="about-value-card">
                <FaEye />
                <h4>Notre vision</h4>
                <p>
                  Encourager la créativité, la concentration et
                  les nouvelles opportunités.
                </p>
              </div>
            </Col>

            <Col md={4}>
              <div className="about-value-card">
                <FaHandshake />
                <h4>Nos valeurs</h4>
                <p>
                  Promouvoir le respect, le partage, la collaboration
                  et l'esprit d'initiative.
                </p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="about-cta py-5">
        <Container className="text-center">
          <h2>Envie de découvrir notre espace ?</h2>
          <p>Découvrez les espaces et les formules proposés.</p>
          <Link to="/espaces" className="btn about-cta-btn">
            Découvrir nos espaces
          </Link>
        </Container>
      </section>

    </div>
  );
};

export default AboutPage;
