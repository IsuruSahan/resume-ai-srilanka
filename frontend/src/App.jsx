import { Container, Row, Col, Card } from 'react-bootstrap'
import Wizard from './components/Wizard.jsx'
import Preview from './components/Preview.jsx'
import { useState } from 'react'

export default function App() {
  const [generatedText, setGeneratedText] = useState('')

  return (
    <div className="bg-light min-vh-100 py-4">
      <Container>
        <Row className="mb-3">
          <Col>
            <h2 className="text-center">ResumeAI 🇱🇰 — Phase 1</h2>
            <p className="text-center text-muted">Create a Resume or Cover Letter in Sinhala/Tamil/English with AI (MVP)</p>
          </Col>
        </Row>
        <Row>
          <Col md={6} className="mb-3">
            <Card className="shadow-sm">
              <Card.Body>
                <Wizard onGenerated={setGeneratedText} />
              </Card.Body>
            </Card>
          </Col>
          <Col md={6}>
            <Card className="shadow-sm">
              <Card.Body>
                <Preview text={generatedText} />
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  )
}
