
import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import pricingHero from '../../assets/entre.jpg';
import {
  FaCheck,
  FaArrowRight,
  FaRegClock,
  FaCalendarWeek,
  FaCalendarAlt,
  FaWifi,
  FaUsers,
  FaLaptop
} from 'react-icons/fa';

const plans = [
  {
    name: 'Daily Access',
    subtitle: 'La liberté de travailler à votre rythme.',
    duration: 'Accès à la journée',
    price: '5 DT',
    icon: <FaRegClock />,
    features: [
      'Un espace de travail confortable',
      'Un environnement propice à la concentration',
      'Une solution flexible'
    ],
  },
  {
    name: 'Weekly Access',
    subtitle: 'Une semaine pour avancer sur vos projets.',
    duration: 'Accès à la semaine',
    price: '30 DT',
    icon: <FaCalendarWeek />,
    featured: true,
    features: [
      'Un espace de travail confortable',
      'Un environnement propice à la concentration',
      'Une formule adaptée à vos objectifs'
    ],
  },
  {
    name: 'Monthly Access',
    subtitle: 'Votre espace de travail au quotidien.',
    duration: 'Accès au mois',
    price: '120 DT',
    icon: <FaCalendarAlt />,
    features: [
      'Un espace de travail régulier',
      'Un environnement professionnel',
      'Une solution pour vos projets à long terme'
    ],
  },
];

const SubscriptionPage = () => {
  return (
    <div className="pricing-page">

      <section
        className="pricing-hero"
        style={{ backgroundImage: `linear-gradient(90deg, rgba(9, 20, 48, .94), rgba(9, 20, 48, .43)), url(${pricingHero})` }}
      >
        <div className="pricing-hero-overlay">
          <Container>
            <Row className="align-items-center">
              <Col lg={8}>
                <span className="pricing-eyebrow">
                  GUINNESS COWORKING SPACE
                </span>

                <h1>
                  Votre espace.<br />
                  <span>Vos ambitions.</span>
                </h1>

                <p>
                  Découvrez une nouvelle façon de travailler,
                  d'étudier et de développer vos idées dans
                  un environnement inspirant.
                </p>

                <Button as={Link} to="/espaces" className="pricing-hero-button">
                  Découvrir nos espaces <FaArrowRight className="ms-2" />
                </Button>
              </Col>
            </Row>
          </Container>
        </div>
      </section>

      <section className="pricing-intro">
        <Container>
          <Row className="align-items-center g-5">
            <Col lg={6}>
              <span className="pricing-section-label">NOS ABONNEMENTS</span>
              <h2>La bonne formule pour chaque ambition.</h2>
            </Col>

            <Col lg={6}>
              <p>
                Que vous soyez étudiant, entrepreneur ou professionnel,
                choisissez la durée qui correspond à votre organisation.
                Chez Guinness, votre espace accompagne vos projets.
              </p>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="pricing-plans">
        <Container>
          <Row className="g-4">
            {plans.map((plan, index) => (
              <Col lg={4} md={6} key={plan.name}>
                <article className={`pricing-plan ${plan.featured ? 'pricing-featured' : ''}`}>
                  {plan.featured && (
                    <div className="pricing-popular">FORMULE À DÉCOUVRIR</div>
                  )}

                  <div className="pricing-plan-icon">{plan.icon}</div>

                  <h3>{plan.name}</h3>
                  <p className="pricing-plan-subtitle">{plan.subtitle}</p>

                  <div className="pricing-duration">{plan.duration}</div>

                  <div className="pricing-amount">
                    {plan.price}
                  </div>

                  <div className="pricing-divider"></div>

                  <p className="pricing-includes">Ce que vous recherchez :</p>

                  <ul>
                    {plan.features.map((feature, i) => (
                      <li key={i}>
                        <FaCheck />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button as={Link} to="/contact" className="pricing-plan-button">
                    Demander les tarifs <FaArrowRight />
                  </Button>
                </article>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      <section className="pricing-benefits">
        <Container>
          <div className="text-center mb-5">
            <span className="pricing-section-label">L'EXPÉRIENCE GUINNESS</span>
            <h2>Bien plus qu'un espace de travail.</h2>
            <p>
              Un environnement pour vous concentrer, échanger et avancer.
            </p>
          </div>

          <Row className="g-4">
            <Col md={4}>
              <div className="benefit-item">
                <FaLaptop />
                <h4>Travaillez autrement</h4>
                <p>Profitez d'un cadre pensé pour accompagner vos journées productives.</p>
              </div>
            </Col>

            <Col md={4}>
              <div className="benefit-item">
                <FaUsers />
                <h4>Rencontrez et échangez</h4>
                <p>Évoluez dans un environnement ouvert aux idées et aux rencontres.</p>
              </div>
            </Col>

            <Col md={4}>
              <div className="benefit-item">
                <FaWifi />
                <h4>Restez connecté</h4>
                <p>Un espace adapté à vos activités professionnelles et académiques.</p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="pricing-cta">
        <Container className="text-center">
          <span>VOTRE PROCHAINE ÉTAPE COMMENCE ICI</span>
          <h2>Prêt à découvrir Guinness ?</h2>
          <p>Contactez notre équipe pour connaître nos disponibilités et nos tarifs.</p>
          <Button as={Link} to="/contact">
            Parlons de votre projet <FaArrowRight className="ms-2" />
          </Button>
        </Container>
      </section>

    </div>
  );
};

export default SubscriptionPage;
