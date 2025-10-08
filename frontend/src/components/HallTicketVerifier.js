import React, { useState, useRef } from 'react';
import { 
  Card, 
  Form, 
  Button, 
  Alert, 
  Row, 
  Col, 
  Badge,
  Spinner 
} from 'react-bootstrap';
import { hallTicketAPI } from '../services/api';

const HallTicketVerifier = () => {
  const [qrData, setQrData] = useState('');
  const [verificationResult, setVerificationResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [scanning, setScanning] = useState(false);
  const fileInputRef = useRef(null);

  const handleVerify = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setVerificationResult(null);

    try {
      const response = await hallTicketAPI.verify(qrData);
      setVerificationResult(response.data.data);
    } catch (error) {
      console.error('Verification error:', error);
      setError(error.response?.data?.message || 'Verification failed. Please check the QR code data.');
    } finally {
      setLoading(false);
    }
  };

  const handleManualEntry = () => {
    // For manual entry, you would implement a form to enter student and exam details
    // This is a placeholder for manual verification functionality
    alert('Manual entry feature would be implemented here with a separate form.');
  };

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      // In a real application, you would use a QR code scanning library
      // This is a placeholder for file-based QR code scanning
      alert('QR code file scanning would be implemented with a proper library.');
    }
  };

  const handleScanClick = () => {
    setScanning(true);
    // In a real application, this would activate the camera for QR scanning
    setTimeout(() => {
      setScanning(false);
      alert('Camera-based QR scanning would be implemented with a proper library.');
    }, 2000);
  };

  const resetForm = () => {
    setQrData('');
    setVerificationResult(null);
    setError('');
  };

  return (
    <div>
      <div className="text-center mb-4">
        <h1 className="fw-bold">Hall Ticket Verification</h1>
        <p className="text-muted">Verify hall tickets using QR codes or manual entry</p>
      </div>
      
      <Row className="justify-content-center">
        <Col md={8} lg={6}>
          <Card className="shadow-sm">
            <Card.Header className="bg-primary text-white text-center">
              <h5 className="mb-0">
                <i className="fas fa-qrcode me-2"></i>
                Verify Hall Ticket
              </h5>
            </Card.Header>
            <Card.Body className="p-4">
              <Form onSubmit={handleVerify}>
                <Form.Group className="mb-4">
                  <Form.Label className="fw-bold">QR Code Data</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={4}
                    value={qrData}
                    onChange={(e) => setQrData(e.target.value)}
                    placeholder="Paste QR code data here or use the scanning options below..."
                    required
                    disabled={loading}
                    style={{ fontSize: '14px', fontFamily: 'monospace' }}
                  />
                  <Form.Text className="text-muted">
                    Enter the QR code data scanned from the student's hall ticket
                  </Form.Text>
                </Form.Group>

                {/* Scanning Options */}
                <div className="mb-4">
                  <label className="form-label fw-bold">Scanning Options</label>
                  <div className="d-grid gap-2 d-md-flex">
                    <Button
                      variant="outline-primary"
                      onClick={handleScanClick}
                      disabled={scanning}
                    >
                      {scanning ? (
                        <>
                          <span className="loading-spinner me-2"></span>
                          Scanning...
                        </>
                      ) : (
                        <>
                          <i className="fas fa-camera me-2"></i>
                          Use Camera
                        </>
                      )}
                    </Button>
                    <Button
                      variant="outline-secondary"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      <i className="fas fa-upload me-2"></i>
                      Upload QR Image
                    </Button>
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleFileUpload}
                      accept="image/*"
                      style={{ display: 'none' }}
                    />
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="d-grid gap-2 d-md-flex">
                  <Button 
                    type="submit" 
                    variant="primary" 
                    disabled={loading || !qrData.trim()}
                    className="flex-grow-1"
                  >
                    {loading ? (
                      <>
                        <span className="loading-spinner me-2"></span>
                        Verifying...
                      </>
                    ) : (
                      <>
                        <i className="fas fa-check-circle me-2"></i>
                        Verify Ticket
                      </>
                    )}
                  </Button>
                  <Button 
                    type="button" 
                    variant="outline-secondary"
                    onClick={handleManualEntry}
                  >
                    <i className="fas fa-keyboard me-2"></i>
                    Manual Entry
                  </Button>
                </div>
              </Form>

              {error && (
                <Alert variant="danger" className="mt-4">
                  <i className="fas fa-exclamation-triangle me-2"></i>
                  {error}
                </Alert>
              )}

              {verificationResult && (
                <Alert variant="success" className="mt-4">
                  <div className="d-flex align-items-center mb-3">
                    <i className="fas fa-check-circle fa-2x me-3"></i>
                    <div>
                      <h5 className="mb-1">Hall Ticket Verified Successfully!</h5>
                      <p className="mb-0 text-muted">Ticket is valid and ready for exam</p>
                    </div>
                  </div>
                  
                  <hr />
                  
                  <Row>
                    <Col md={6}>
                      <h6>Student Information</h6>
                      <div className="mb-2">
                        <strong>Name:</strong> {verificationResult.student.name}
                      </div>
                      <div className="mb-2">
                        <strong>ID:</strong> {verificationResult.student.studentId}
                      </div>
                      <div className="mb-2">
                        <strong>Course:</strong> {verificationResult.student.course}
                      </div>
                      <div className="mb-2">
                        <strong>Semester:</strong> {verificationResult.student.semester}
                      </div>
                    </Col>
                    
                    <Col md={6}>
                      <h6>Exam Information</h6>
                      <div className="mb-2">
                        <strong>Exam:</strong> {verificationResult.exam.examName}
                      </div>
                      <div className="mb-2">
                        <strong>Subject:</strong> {verificationResult.exam.subject}
                      </div>
                      <div className="mb-2">
                        <strong>Set:</strong> <Badge bg="primary">{verificationResult.examSet}</Badge>
                      </div>
                      <div className="mb-2">
                        <strong>Seat:</strong> <Badge bg="success">{verificationResult.seatNumber}</Badge>
                      </div>
                      <div className="mb-2">
                        <strong>Room:</strong> <Badge bg="warning" text="dark">{verificationResult.roomNumber}</Badge>
                      </div>
                    </Col>
                  </Row>
                  
                  {verificationResult.verifiedAt && (
                    <div className="mt-3 p-2 bg-light rounded">
                      <small className="text-muted">
                        <i className="fas fa-clock me-1"></i>
                        Verified at: {new Date(verificationResult.verifiedAt).toLocaleString()}
                      </small>
                    </div>
                  )}
                  
                  <div className="text-center mt-3">
                    <Button 
                      variant="success" 
                      size="sm"
                      onClick={resetForm}
                    >
                      <i className="fas fa-redo me-2"></i>
                      Verify Another Ticket
                    </Button>
                  </div>
                </Alert>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Instructions and Information */}
      <Row className="mt-5">
        <Col md={6}>
          <Card className="h-100 shadow-sm">
            <Card.Header className="bg-info text-white">
              <h6 className="mb-0">
                <i className="fas fa-info-circle me-2"></i>
                Verification Instructions
              </h6>
            </Card.Header>
            <Card.Body>
              <ul className="list-unstyled">
                <li className="mb-2">
                  <i className="fas fa-qrcode text-primary me-2"></i>
                  Scan the QR code from the student's hall ticket
                </li>
                <li className="mb-2">
                  <i className="fas fa-camera text-success me-2"></i>
                  Use camera for quick scanning (requires permission)
                </li>
                <li className="mb-2">
                  <i className="fas fa-upload text-warning me-2"></i>
                  Upload QR code image if scanning is not possible
                </li>
                <li className="mb-2">
                  <i className="fas fa-keyboard text-secondary me-2"></i>
                  Use manual entry for special cases
                </li>
                <li className="mb-2">
                  <i className="fas fa-check text-success me-2"></i>
                  System automatically marks ticket as used after verification
                </li>
              </ul>
            </Card.Body>
          </Card>
        </Col>
        
        <Col md={6}>
          <Card className="h-100 shadow-sm">
            <Card.Header className="bg-warning text-dark">
              <h6 className="mb-0">
                <i className="fas fa-exclamation-triangle me-2"></i>
                What to Check
              </h6>
            </Card.Header>
            <Card.Body>
              <ul className="list-unstyled">
                <li className="mb-2">
                  <i className="fas fa-id-card text-primary me-2"></i>
                  Verify student identity with official ID card
                </li>
                <li className="mb-2">
                  <i className="fas fa-calendar text-success me-2"></i>
                  Check exam date and time validity
                </li>
                <li className="mb-2">
                  <i className="fas fa-door-open text-info me-2"></i>
                  Confirm seat and room assignment
                </li>
                <li className="mb-2">
                  <i className="fas fa-ban text-danger me-2"></i>
                  Ensure ticket hasn't been used before
                </li>
                <li className="mb-2">
                  <i className="fas fa-clipboard-check text-success me-2"></i>
                  Mark attendance after successful verification
                </li>
              </ul>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Statistics Card */}
      {verificationResult && (
        <Card className="mt-4 bg-light border-0">
          <Card.Body className="text-center">
            <Row>
              <Col md={3}>
                <div className="text-primary">
                  <i className="fas fa-user-check fa-2x mb-2"></i>
                  <h5>Student Verified</h5>
                </div>
              </Col>
              <Col md={3}>
                <div className="text-success">
                  <i className="fas fa-ticket-alt fa-2x mb-2"></i>
                  <h5>Ticket Valid</h5>
                </div>
              </Col>
              <Col md={3}>
                <div className="text-info">
                  <i className="fas fa-door-open fa-2x mb-2"></i>
                  <h5>Seat Assigned</h5>
                </div>
              </Col>
              <Col md={3}>
                <div className="text-warning">
                  <i className="fas fa-clock fa-2x mb-2"></i>
                  <h5>Ready for Exam</h5>
                </div>
              </Col>
            </Row>
          </Card.Body>
        </Card>
      )}
    </div>
  );
};

export default HallTicketVerifier;