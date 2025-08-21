import { useState } from 'react'
import { Button, Form, ProgressBar } from 'react-bootstrap'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

export default function Wizard({ onGenerated }) {
  const [step, setStep] = useState(1)
  const [type, setType] = useState('resume')
  const [language, setLanguage] = useState('English')
  const [tone, setTone] = useState('professional')
  const [personal, setPersonal] = useState({ name: '', email: '', phone: '' })
  const [education, setEducation] = useState({ school: '', qualification: '' })
  const [skills, setSkills] = useState('Communication, Teamwork, MS Office')
  const [experience, setExperience] = useState('')

  const percent = (step / 3) * 100

  const generate = async () => {
    onGenerated('Generating...')
    const res = await fetch(`${API_URL}/api/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type, language, tone, personal, education, skills, experience })
    })
    const data = await res.json()
    if (data.ok) onGenerated(data.text)
    else onGenerated('Error: ' + data.error)
  }

  return (
    <div>
      <ProgressBar now={percent} className="mb-3" />

      {step === 1 && (
        <Form>
          <Form.Group className="mb-2">
            <Form.Label>Document Type</Form.Label>
            <Form.Select value={type} onChange={e => setType(e.target.value)}>
              <option value="resume">Resume</option>
              <option value="cover_letter">Cover Letter</option>
            </Form.Select>
          </Form.Group>
          <Form.Group className="mb-2">
            <Form.Label>Language / භාෂාව / மொழி</Form.Label>
            <Form.Select value={language} onChange={e => setLanguage(e.target.value)}>
              <option>English</option>
              <option>Sinhala</option>
              <option>Tamil</option>
            </Form.Select>
          </Form.Group>
          <Form.Group className="mb-2">
            <Form.Label>Tone</Form.Label>
            <Form.Select value={tone} onChange={e => setTone(e.target.value)}>
              <option>professional</option>
              <option>friendly</option>
              <option>formal</option>
            </Form.Select>
          </Form.Group>
          <Form.Group className="mb-2">
            <Form.Label>Full Name / සම්පූර්ණ නම / முழு பெயர்</Form.Label>
            <Form.Control value={personal.name} onChange={e => setPersonal(p => ({...p, name: e.target.value}))} placeholder="e.g., Isuru Perera" />
          </Form.Group>
          <Form.Group className="mb-2">
            <Form.Label>Email</Form.Label>
            <Form.Control value={personal.email} onChange={e => setPersonal(p => ({...p, email: e.target.value}))} placeholder="you@example.com" />
          </Form.Group>
          <Form.Group className="mb-2">
            <Form.Label>Phone</Form.Label>
            <Form.Control value={personal.phone} onChange={e => setPersonal(p => ({...p, phone: e.target.value}))} placeholder="07X-XXXXXXX" />
          </Form.Group>
          <div className="d-flex justify-content-end">
            <Button onClick={() => setStep(2)}>Next</Button>
          </div>
        </Form>
      )}

      {step === 2 && (
        <Form>
          <Form.Group className="mb-2">
            <Form.Label>Education (School/University)</Form.Label>
            <Form.Control value={education.school} onChange={e => setEducation(s => ({...s, school: e.target.value}))} placeholder="Ananda College / University of Moratuwa" />
          </Form.Group>
          <Form.Group className="mb-2">
            <Form.Label>Qualification</Form.Label>
            <Form.Control value={education.qualification} onChange={e => setEducation(s => ({...s, qualification: e.target.value}))} placeholder="G.C.E A/L (Commerce) 2022" />
          </Form.Group>
          <Form.Group className="mb-2">
            <Form.Label>Skills (comma separated)</Form.Label>
            <Form.Control as="textarea" rows={2} value={skills} onChange={e => setSkills(e.target.value)} />
          </Form.Group>
          <div className="d-flex justify-content-between">
            <Button variant="secondary" onClick={() => setStep(1)}>Back</Button>
            <Button onClick={() => setStep(3)}>Next</Button>
          </div>
        </Form>
      )}

      {step === 3 && (
        <Form>
          <Form.Group className="mb-2">
            <Form.Label>Experience (optional)</Form.Label>
            <Form.Control as="textarea" rows={4} value={experience} onChange={e => setExperience(e.target.value)} placeholder="Company, Role, Achievements..." />
          </Form.Group>
          <div className="d-flex justify-content-between">
            <Button variant="secondary" onClick={() => setStep(2)}>Back</Button>
            <Button onClick={generate}>Generate</Button>
          </div>
        </Form>
      )}
    </div>
  )
}
