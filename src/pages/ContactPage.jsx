import { useState } from 'react';
import { Alert, Card, Col, Container, Form, Row } from 'react-bootstrap';
import { useDispatch } from 'react-redux';
import { FaClock, FaEnvelope, FaMapMarkerAlt, FaPaperPlane, FaPhoneAlt } from 'react-icons/fa';
import { submitInquiry } from '../store/slices/feedbackSlice';

export default function ContactPage() {
  const dispatch = useDispatch();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Custom Kerala Itinerary');
  const [travelMonth, setTravelMonth] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await dispatch(
      submitInquiry({ name, email, topic, travelMonth, message })
    );
    if (submitInquiry.fulfilled.match(res)) {
      setStatus({ type: 'success', text: 'Your inquiry has been saved. Our Kochi desk will respond shortly.' });
      setName('');
      setEmail('');
      setTravelMonth('');
      setMessage('');
    } else {
      setStatus({ type: 'danger', text: res.payload || 'Unable to submit inquiry.' });
    }
  };

  return (
    <>
      <section
        className="te-page-banner position-relative d-flex align-items-end text-white"
        style={{ backgroundImage: 'url(/images/kovalam.jpg)' }}
      >
        <Container className="position-relative z-2">
          <Row>
            <Col lg={8}>
              <span className="te-eyebrow text-te-aqua">Concierge Desk</span>
              <h1 className="display-5 fw-bold text-white mb-3">Connect With TravelEase</h1>
              <p className="lead text-light text-opacity-90 mb-0">
                Questions about custom Kerala circuits, agency partnerships, or curated itineraries?
                Our Kochi hospitality desk is ready to assist.
              </p>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="te-section bg-te-pearl">
        <Container>
          <Row className="g-5">
            <Col lg={5}>
              <span className="te-eyebrow">Kochi Hospitality Office</span>
              <h2 className="h2 mb-4">We’d Love to Hear From You</h2>
              <Card className="rounded-4 p-4 border shadow-sm d-flex flex-column gap-4">
                {[
                  {
                    icon: <FaMapMarkerAlt />,
                    title: 'Studio Address',
                    text: 'Suite 402, Harbour View Towers, Marine Drive Promenade, Ernakulam, Kochi 682031, Kerala',
                  },
                  {
                    icon: <FaPhoneAlt />,
                    title: 'Telephone',
                    text: '+91 484 290 8844 / +91 98470 11223',
                  },
                  {
                    icon: <FaEnvelope />,
                    title: 'Email Desk',
                    text: 'concierge@traveleasekerala.com',
                  },
                  {
                    icon: <FaClock />,
                    title: 'Concierge Hours',
                    text: 'Monday – Saturday, 9:00 AM – 7:00 PM IST',
                  },
                ].map((info) => (
                  <div key={info.title} className="d-flex gap-3">
                    <div
                      className="rounded-3 d-inline-flex align-items-center justify-content-center flex-shrink-0 text-te-teal fs-5"
                      style={{ width: '44px', height: '44px', backgroundColor: 'rgba(8,127,149,0.1)' }}
                    >
                      {info.icon}
                    </div>
                    <div>
                      <h3 className="h6 mb-1">{info.title}</h3>
                      <p className="small text-muted mb-0">{info.text}</p>
                    </div>
                  </div>
                ))}
              </Card>
            </Col>

            <Col lg={7}>
              <Card className="rounded-4 p-4 p-md-5 border shadow-sm">
                <h3 className="h4 mb-2">Send an Inquiry</h3>
                <p className="small text-muted mb-4">
                  Share your preferred Kerala destinations or agency partnership query below.
                </p>

                {status && (
                  <Alert variant={status.type} className="rounded-3 small">
                    {status.text}
                  </Alert>
                )}

                <Form onSubmit={handleSubmit}>
                  <Row className="g-3">
                    <Col md={6}>
                      <Form.Group>
                        <Form.Label className="small fw-semibold">Full Name</Form.Label>
                        <Form.Control
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Aarav Menon"
                          required
                        />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group>
                        <Form.Label className="small fw-semibold">Email Address</Form.Label>
                        <Form.Control
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          required
                        />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group>
                        <Form.Label className="small fw-semibold">Topic</Form.Label>
                        <Form.Select value={topic} onChange={(e) => setTopic(e.target.value)}>
                          <option>Custom Kerala Itinerary</option>
                          <option>Package Inquiry</option>
                          <option>Travel Agency Partnership</option>
                          <option>General Support</option>
                        </Form.Select>
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group>
                        <Form.Label className="small fw-semibold">Preferred Travel Month</Form.Label>
                        <Form.Control
                          value={travelMonth}
                          onChange={(e) => setTravelMonth(e.target.value)}
                          placeholder="e.g. January 2027"
                        />
                      </Form.Group>
                    </Col>
                    <Col xs={12}>
                      <Form.Group>
                        <Form.Label className="small fw-semibold">Your Message</Form.Label>
                        <Form.Control
                          as="textarea"
                          rows={4}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="Tell us about your dream Kerala escape..."
                          required
                        />
                      </Form.Group>
                    </Col>
                    <Col xs={12} className="pt-2">
                      <button
                        type="submit"
                        className="btn btn-primary rounded-pill px-5 py-3 d-inline-flex align-items-center gap-2"
                      >
                        <FaPaperPlane size={13} />
                        <span>Send Message</span>
                      </button>
                    </Col>
                  </Row>
                </Form>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
}
