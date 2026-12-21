
import { Container, Row, Col, Form, Button } from 'react-bootstrap';
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaClock,
  FaArrowRight
} from 'react-icons/fa';

const ContactPage = () => {
  return (
    <div className="contact-page">

      <section className="contact-hero">
        <Container>
          <span>RESTONS EN CONTACT</span>
          <h1>Parlons de votre prochain projet</h1>
          <p>
            Une question sur nos espaces ou nos abonnements ?
            Notre équipe est à votre écoute.
          </p>
        </Container>
      </section>

      <section className="py-5">
        <Container className="py-lg-4">
          <Row className="g-5">

            <Col lg={5}>
              <span className="contact-label">NOS COORDONNÉES</span>
              <h2>Nous sommes à votre écoute</h2>
              <p className="text-muted lh-lg mb-4">
                Contactez Guinness Coworking Space pour obtenir
                des informations ou organiser une visite.
              </p>

              <div className="contact-info-item">
                <div className="contact-info-icon"><FaMapMarkerAlt /></div>
                <div>
                  <h5>Adresse</h5>
                  <p>Avenue Majida Boulila, en face de la Faculté de Médecine </p>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-info-icon"><FaPhoneAlt /></div>
                <div>
                  <h5>Téléphone</h5>
                  <p>+216 20 183 103</p>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-info-icon"><FaEnvelope /></div>
                <div>
                  <h5>Email</h5>
                  <p>guinnesscoworkingspace@gmail.com</p>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-info-icon"><FaClock /></div>
                <div>
                  <h5>Horaires</h5>
                  <p>24 heures sur 24</p>
                </div>
              </div>
            </Col>

            <Col lg={7}>
              <div className="contact-form-card">
                <h3>Envoyez-nous un message</h3>
                <p className="text-muted mb-4">
                  Remplissez le formulaire et indiquez-nous
                  comment nous pouvons vous aider.
                </p>

                <Form>
                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Nom complet</Form.Label>
                        <Form.Control
                          type="text"
                          placeholder="Votre nom"
                          required
                        />
                      </Form.Group>
                    </Col>

                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Adresse email</Form.Label>
                        <Form.Control
                          type="email"
                          placeholder="exemple@email.com"
                          required
                        />
                      </Form.Group>
                    </Col>
                  </Row>

                  <Form.Group className="mb-3">
                    <Form.Label>Objet</Form.Label>
                    <Form.Control
                      type="text"
                      placeholder="Objet de votre message"
                      required
                    />
                  </Form.Group>

                  <Form.Group className="mb-4">
                    <Form.Label>Votre message</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={5}
                      placeholder="Écrivez votre message..."
                      required
                    />
                  </Form.Group>

                  <Button type="button" className="contact-submit-btn">
                    Envoyer le message <FaArrowRight className="ms-2" />
                  </Button>
                </Form>

                <small className="text-muted d-block mt-3">
                  Le formulaire est visuel pour le moment.
                  L'envoi sera activé après la connexion au backend.
                </small>
              </div>
            </Col>

          </Row>
        </Container>
      </section>

    </div>
  );
};

export default ContactPage;
