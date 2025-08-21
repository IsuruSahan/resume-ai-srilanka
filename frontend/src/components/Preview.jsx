import { Button } from 'react-bootstrap'

export default function Preview({ text }) {
  const downloadTxt = () => {
    const blob = new Blob([text || ''], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'document.txt'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div>
      <h5>Preview</h5>
      <pre style={{whiteSpace: 'pre-wrap'}} className="p-2 bg-light border rounded" data-testid="preview">
        {text || 'Your AI generated resume/cover letter will appear here...'}
      </pre>
      <div className="d-flex gap-2">
        <Button onClick={downloadTxt} disabled={!text}>Download .txt</Button>
      </div>
    </div>
  )
}
