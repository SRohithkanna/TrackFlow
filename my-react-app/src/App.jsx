import React, { useState, useEffect } from 'react';
import './App.css';
import TimeLogForm from './components/TimeLogForm';
import TimeLogTable from './components/TimeLogTable';
import ProspectSummary from './components/ProspectSummary';
import TimeLogService from './services/TimeLogService';
import Dialog from './components/Dialog';

function App() {
  const [timeLogs, setTimeLogs] = useState([]);
  const [formData, setFormData] = useState({
    id: null, date: '', name: '', resourceName: '',
    effortHours: '', remarks: '', startDate: '', onboardedDate: '', status: 'Active'
  });
  const [isEditing, setIsEditing] = useState(false);
  const [message, setMessage] = useState('');
  const [msgType, setMsgType] = useState('success');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedProspect, setSelectedProspect] = useState('');
  const [showSummary, setShowSummary] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => { retrieveTimeLogs(); }, []);

  const retrieveTimeLogs = () => {
    TimeLogService.getAll()
      .then((response) => { setTimeLogs(response.data); setMessage(''); })
      .catch(() => { setMessage('Failed to fetch logs'); setMsgType('error'); });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const action = isEditing
      ? TimeLogService.update(formData.id, formData)
      : TimeLogService.create(formData);
    action
      .then(() => {
        setMessage(isEditing ? 'Log updated successfully!' : 'Log added successfully!');
        setMsgType('success');
        retrieveTimeLogs();
        setIsEditing(false);
        resetForm();
        setIsDialogOpen(false);
      })
      .catch(() => { setMessage('Error saving log'); setMsgType('error'); });
  };

  const resetForm = () => {
    setFormData({ id: null, date: '', name: '', resourceName: '', effortHours: '', remarks: '', startDate: '', onboardedDate: '', status: 'Active' });
  };

  const handleEdit = (log) => {
    setFormData({ id: log._id || log.id, date: log.date, name: log.name, resourceName: log.resourceName, effortHours: log.effortHours.toString(), remarks: log.remarks, startDate: log.startDate, onboardedDate: log.onboardedDate, status: log.status });
    setIsEditing(true);
    setIsDialogOpen(true);
    setMessage('');
  };

  const handleDelete = (id) => {
    if (!window.confirm('Delete this time log?')) return;
    TimeLogService.remove(id)
      .then(() => { setMessage('Log deleted.'); setMsgType('success'); retrieveTimeLogs(); })
      .catch(() => { setMessage('Error deleting log'); setMsgType('error'); });
  };

  const getProspectSummary = () => {
    const map = new Map();
    timeLogs.forEach((log) => {
      const name = log.name;
      const effort = parseFloat(log.effortHours) || 0;
      if (!map.has(name)) map.set(name, { prospectName: name, totalHoursSpent: 0, startDate: log.startDate || '', onboardedDate: log.onboardedDate || '', status: log.status || 'Unknown' });
      map.get(name).totalHoursSpent += effort;
    });
    return Array.from(map.values());
  };

  const getUniqueProspects = () => Array.from(new Set(timeLogs.map(l => l.name).filter(n => n?.trim())));

  const totalHours = timeLogs.reduce((s, l) => s + (parseFloat(l.effortHours) || 0), 0);
  const activeCount = [...new Set(timeLogs.filter(l => l.status === 'Active').map(l => l.name))].length;

  const filteredTimeLogs = timeLogs.filter((log) => {
    const matchProspect = !selectedProspect || log.name === selectedProspect;
    const q = searchQuery.toLowerCase();
    const matchSearch = !q || log.name?.toLowerCase().includes(q) || log.resourceName?.toLowerCase().includes(q) || log.remarks?.toLowerCase().includes(q);
    return matchProspect && matchSearch;
  });

  return (
    <div className="app-wrapper">
      <div className="container">
        {/* Header */}
        <div className="app-header">
          <div className="app-header-left">
            <h1>Track<span>Flow</span></h1>
            
          </div>
          <button className="btn btn-primary" onClick={() => { setIsEditing(false); resetForm(); setIsDialogOpen(true); }}>
            + New Log
          </button>
        </div>

        {/* Stats */}
        <div className="stat-cards">
          <div className="stat-card">
            <div className="stat-label">Total Logs</div>
            <div className="stat-value">{timeLogs.length}</div>
            <div className="stat-sub">entries recorded</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Total Hours</div>
            <div className="stat-value">{totalHours.toFixed(1)}</div>
            <div className="stat-sub">hours logged</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Prospects</div>
            <div className="stat-value">{getUniqueProspects().length}</div>
            <div className="stat-sub">unique prospects</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">Active</div>
            <div className="stat-value">{activeCount}</div>
            <div className="stat-sub">active prospects</div>
          </div>
        </div>

        {/* Message */}
        {message && <div className={`status-message ${msgType}`}>{message}</div>}

        {/* Toolbar + Table */}
        <div className="card">
          <div className="toolbar" style={{ marginBottom: '20px' }}>
            <div className="toolbar-left">
              <input
                className="search-input"
                type="text"
                placeholder="Search logs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <select
                className="filter-select"
                value={selectedProspect}
                onChange={(e) => setSelectedProspect(e.target.value)}
              >
                <option value="">All Prospects</option>
                {getUniqueProspects().map((name) => (
                  <option key={name} value={name}>{name}</option>
                ))}
              </select>
            </div>
          </div>
          <TimeLogTable timeLogs={filteredTimeLogs} handleEdit={handleEdit} handleDelete={handleDelete} />
        </div>

        {/* Summary toggle */}
        <div className="toggle-section">
          <button className="btn btn-outline" onClick={() => setShowSummary(prev => !prev)}>
            {showSummary ? 'Hide Summary' : 'Show Prospect Summary'}
          </button>
        </div>

        {showSummary && (
          <div className="card">
            <ProspectSummary prospectSummary={getProspectSummary()} />
          </div>
        )}

        {/* Dialog */}
        <Dialog open={isDialogOpen} onClose={() => setIsDialogOpen(false)}>
          <TimeLogForm
            formData={formData}
            setFormData={setFormData}
            handleChange={handleChange}
            handleSubmit={handleSubmit}
            isEditing={isEditing}
            setIsEditing={setIsEditing}
            closeForm={() => setIsDialogOpen(false)}
          />
        </Dialog>
      </div>
    </div>
  );
}

export default App;
