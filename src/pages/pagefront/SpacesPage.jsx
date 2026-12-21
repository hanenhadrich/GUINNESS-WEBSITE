
import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import aboutHero from '../../assets/about1.jpg';
import { FaArrowRight, FaLaptop, FaBookOpen, FaUsers } from 'react-icons/fa';
import imageCoworking from "../../assets/entre1.jpeg";
import imageEtude from "../../assets/waw.jpg";
import imageReunion from "../../assets/bureau.jpg";

const spaces = [
  {
    title: 'Espace Coworking',
    description: 'Un environnement professionnel et confortable pour travailler, partager et développer vos projets.',
    image: imageCoworking,
    icon: <FaLaptop />,
    features: [
      'Espace de travail',
      'Ambiance professionnelle',
      'Confort et concentration'
    ]
  },
  {
    title: 'Espace Étude',
    description: 'Un cadre agréable pour réviser, apprendre et avancer dans vos objectifs académiques.',
    image: imageEtude,
    icon: <FaBookOpen />,
    features: [
      'Cadre calme',
      'Espace de concentration',
      'Environnement convivial'
    ]
  },
  {
    title: 'Salle de réunion',
    description: 'Un espace adapté aux réunions, aux échanges professionnels et aux séances de travail en équipe.',
    image: imageReunion,
    icon: <FaUsers />,
    features: [
      'Rencontres professionnelles',
      'Travail en équipe',
      'Échanges et collaboration'
    ]
  }
];

const SpacesPage = () => {
  return (
    <div className="spaces-page">

      <section
        className="spaces-hero"
        style={{ backgroundImage: `linear-gradient(110deg, rgba(9, 19, 42, .96), rgba(16, 29, 58, .76)), url(${aboutHero})` }}
      >
        <Container>
          <span>NOS ESPACES</span>
          <h1>Un lieu pour chaque ambition</h1>
          <p>
            Découvrez des environnements conçus pour travailler,
            étudier et collaborer.
          </p>
        </Container>
      </section>

      <section className="py-5">
        <Container className="py-lg-4">
          <div className="text-center mb-5">
            <span className="spaces-label">DÉCOUVREZ GUINNESS</span>
            <h2 className="spaces-heading">Nos espaces à votre disposition</h2>
            <p className="text-muted">
              Choisissez l'environnement qui correspond à vos besoins.
            </p>
          </div>

          {spaces.map((space, index) => (
            <Row
              className={`align-items-center g-4 mb-5 spaces-row ${index % 2 !== 0 ? 'flex-lg-row-reverse' : ''}`}
              key={space.title}
            >
              <Col lg={6}>
                <img
                  src={space.image}
                  alt={space.title}
                  className="spaces-image"
                />
              </Col>

              <Col lg={6}>
                <div className="spaces-content">
                  <div className="spaces-icon">{space.icon}</div>
                  <h3>{space.title}</h3>
                  <p>{space.description}</p>

                  <ul>
                    {space.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>

                  <Button
                    as={Link}
                    to="/contact"
                    className="spaces-button"
                  >
                    Demander des informations <FaArrowRight className="ms-2" />
                  </Button>
                </div>
              </Col>
            </Row>
          ))}
        </Container>
      </section>

      <section className="spaces-cta py-5">
        <Container className="text-center">
          <h2>Trouvez votre espace idéal</h2>
          <p>Contactez-nous pour en savoir plus sur nos espaces et nos formules.</p>
          <Button as={Link} to="/contact" className="spaces-button">
            Nous contacter <FaArrowRight className="ms-2" />
          </Button>
        </Container>
      </section>

    </div>
  );
};

export default SpacesPage;
