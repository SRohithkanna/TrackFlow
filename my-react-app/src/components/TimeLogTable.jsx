import React from 'react';

const statusBadge = (status) => {
  const map = { Active: 'badge-active', 'On Hold': 'badge-onhold', Completed: 'badge-completed', Zero: 'badge-zero', Unknown: 'badge-unknown' };
  return <span className={`badge ${map[status] || 'badge-unknown'}`}>{status}</span>;
};

function TimeLogTable({ timeLogs, handleEdit, handleDelete }) {
  return (
    <div className="table-section">
      <h2>Time Log Details</h2>
      {timeLogs.length === 0 ? (
        <p className="no-data">No time logs found. Add your first entry!</p>
      ) : (
        <div className="table-responsive">
          <table className="time-log-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Date</th>
                <th>Prospect Name</th>
                <th>Resource</th>
                <th>Effort (Hrs)</th>
                <th>Remarks</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {timeLogs.map((log, index) => (
                <tr key={log._id || log.id}>
                  <td style={{ color: 'var(--text-secondary)' }}>{index + 1}</td>
                  <td>{log.date}</td>
                  <td style={{ fontWeight: 500 }}>{log.name}</td>
                  <td>{log.resourceName}</td>
                  <td>{log.effortHours}</td>
                  <td style={{ maxWidth: '200px', color: 'var(--text-secondary)', fontSize: '0.82rem' }}>{log.remarks}</td>
                  <td className="actions">
                    <button className="btn btn-sm btn-edit" onClick={() => handleEdit(log)}>Edit</button>
                    <button className="btn btn-sm btn-delete" onClick={() => handleDelete(log._id || log.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default TimeLogTable;
