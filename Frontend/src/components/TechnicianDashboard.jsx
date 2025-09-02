import { useState } from 'react';
import axios from 'axios';
import './TechnicianDashboard.css';

const TechnicianDashboard = ({ token }) => {
  const [formData, setFormData] = useState({
    patientName: '',
    patientId: '',
    scanType: '',
    region: '',
    image: null
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'image') {
      setFormData({ ...formData, image: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    const data = new FormData();
    data.append('patientName', formData.patientName);
    data.append('patientId', formData.patientId);
    data.append('scanType', formData.scanType);
    data.append('region', formData.region);
    data.append('image', formData.image);

    try {
      const response = await axios.post('http://localhost:4000/scans/upload', data, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'multipart/form-data'
        }
      });
      setSuccess('Scan uploaded successfully!');
      // Reset form
      setFormData({
        patientName: '',
        patientId: '',
        scanType: '',
        region: '',
        image: null
      });
      // Clear file input
      document.getElementById('image').value = '';
    } catch (err) {
      setError(err.response?.data?.error || 'Upload failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="technician-dashboard">
      <h2>Technician Dashboard - Upload Dental Scan</h2>
      <div className="upload-form-container">
        <form onSubmit={handleSubmit} className="upload-form">
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="patientName">Patient Name:</label>
              <input
                type="text"
                id="patientName"
                name="patientName"
                value={formData.patientName}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="patientId">Patient ID:</label>
              <input
                type="text"
                id="patientId"
                name="patientId"
                value={formData.patientId}
                onChange={handleChange}
                required
              />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="scanType">Scan Type:</label>
              <select
                id="scanType"
                name="scanType"
                value={formData.scanType}
                onChange={handleChange}
                required
              >
                <option value="">Select Scan Type</option>
                <option value="X-Ray">X-Ray</option>
                <option value="CT Scan">CT Scan</option>
                <option value="MRI">MRI</option>
                <option value="Panoramic">Panoramic</option>
                <option value="Intraoral">Intraoral</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="region">Region:</label>
              <select
                id="region"
                name="region"
                value={formData.region}
                onChange={handleChange}
                required
              >
                <option value="">Select Region</option>
                <option value="Upper Jaw">Upper Jaw</option>
                <option value="Lower Jaw">Lower Jaw</option>
                <option value="Front Teeth">Front Teeth</option>
                <option value="Back Teeth">Back Teeth</option>
                <option value="Full Mouth">Full Mouth</option>
              </select>
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="image">Scan Image:</label>
            <input
              type="file"
              id="image"
              name="image"
              accept="image/*"
              onChange={handleChange}
              required
            />
          </div>
          {error && <div className="error-message">{error}</div>}
          {success && <div className="success-message">{success}</div>}
          <button type="submit" disabled={loading}>
            {loading ? 'Uploading...' : 'Upload Scan'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default TechnicianDashboard;
