import React from 'react';

const statusBadge = (status) => {
  const map = { Active: 'badge-active', 'On Hold': 'badge-onhold', Completed: 'badge-completed', Zero: 'badge-zero', Unknown: 'badge-unknown' };
  return <span className={`badge ${map[status] || 'badge-unknown'}`}>{status}</span>;
};

function ProspectSummary({ prospectSummary }) {
  return (
    <div className="summary-section">
      <h2>Prospect Summary</h2>
      {prospectSummary.length === 0 ? (
        <p className="no-data">No prospect data available.</p>
      ) : (
        <div className="table-responsive">
          <table className="summary-table">
            <thead>
              <tr>
                <th>Prospect Name</th>
                <th>Start Date</th>
                <th>Onboarded Date</th>
                <th>Total Hours</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {prospectSummary.map((s) => (
                <tr key={s.prospectName}>
                  <td style={{ fontWeight: 500 }}>{s.prospectName}</td>
                  <td>{s.startDate || '—'}</td>
                  <td>{s.onboardedDate || '—'}</td>
                  <td><strong>{s.totalHoursSpent.toFixed(1)}</strong> hrs</td>
                  <td>{statusBadge(s.status)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default ProspectSummary;
