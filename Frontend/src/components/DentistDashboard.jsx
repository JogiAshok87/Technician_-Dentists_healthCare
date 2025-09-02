import { useState, useEffect } from 'react';
import axios from 'axios';
import jsPDF from 'jspdf';
import './DentistDashboard.css';

const DentistDashboard = ({ token }) => {
  const [scans, setScans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchScans();
  }, []);

  const fetchScans = async () => {
    try {
      const response = await axios.get('http://localhost:4000/scans', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      setScans(response.data);
    } catch (err) {
      setError('Failed to fetch scans');
    } finally {
      setLoading(false);
    }
  };

  const downloadPDF = (scan) => {
    const pdf = new jsPDF();
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();

    // Add title
    pdf.setFontSize(20);
    pdf.text('OralVis Healthcare - Dental Scan Report', pageWidth / 2, 20, { align: 'center' });

    // Add scan details
    pdf.setFontSize(12);
    let yPosition = 40;
    pdf.text(`Patient Name: ${scan.patientName}`, 20, yPosition);
    yPosition += 10;
    pdf.text(`Patient ID: ${scan.patientId}`, 20, yPosition);
    yPosition += 10;
    pdf.text(`Scan Type: ${scan.scanType}`, 20, yPosition);
    yPosition += 10;
    pdf.text(`Region: ${scan.region}`, 20, yPosition);
    yPosition += 10;
    pdf.text(`Upload Date: ${new Date(scan.uploadDate).toLocaleDateString()}`, 20, yPosition);
    yPosition += 10;
    pdf.text(`Uploaded By: ${scan.uploadedByEmail}`, 20, yPosition);

    // Add image if possible (this is simplified - in a real app you'd need to handle image loading)
    yPosition += 20;
    pdf.setFontSize(10);
    pdf.text('Scan Image URL:', 20, yPosition);
    yPosition += 10;
    pdf.text(scan.imageUrl, 20, yPosition, { maxWidth: pageWidth - 40 });

    // Save the PDF
    pdf.save(`scan-report-${scan.patientId}.pdf`);
  };

  const viewFullImage = (imageUrl) => {
    window.open(imageUrl, '_blank');
  };

  if (loading) {
    return <div className="loading">Loading scans...</div>;
  }

  if (error) {
    return <div className="error-message">{error}</div>;
  }

  return (
    <div className="dentist-dashboard">
      <h2>Dentist Dashboard - View Dental Scans</h2>
      {scans.length === 0 ? (
        <p className="no-scans">No scans available</p>
      ) : (
        <div className="scans-grid">
          {scans.map((scan) => (
            <div key={scan.id} className="scan-card">
              <div className="scan-image">
                <img src={scan.imageUrl} alt={`Scan for ${scan.patientName}`} />
              </div>
              <div className="scan-details">
                <h3>{scan.patientName}</h3>
                <p><strong>Patient ID:</strong> {scan.patientId}</p>
                <p><strong>Scan Type:</strong> {scan.scanType}</p>
                <p><strong>Region:</strong> {scan.region}</p>
                <p><strong>Upload Date:</strong> {new Date(scan.uploadDate).toLocaleDateString()}</p>
                <p><strong>Uploaded By:</strong> {scan.uploadedByEmail}</p>
              </div>
              <div className="scan-actions">
                <button onClick={() => viewFullImage(scan.imageUrl)} className="view-btn">
                  View Full Image
                </button>
                <button onClick={() => downloadPDF(scan)} className="download-btn">
                  Download Report
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default DentistDashboard;
