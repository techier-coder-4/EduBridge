import React, { useState } from 'react';
import { Calendar, Clock, BookOpen, AlertTriangle, CheckCircle, FileText } from 'lucide-react';
import { usePortal } from '../context/PortalContext';

const SessionCard = ({ session, studentName, variant = "dashboard" }) => {
  const { handleReschedule, addStudentReport } = usePortal();
  const [isReporting, setIsReporting] = useState(false);
  const [reportText, setReportText] = useState('');

  const isReschedule = session.status === 'reschedule_requested';

  const handleSubmitReport = () => {
    if (reportText.trim()) {
      addStudentReport(session.student_id, reportText, session.id);
      setIsReporting(false);
    }
  };

  return (
    <div className="glass-card flex-between" style={{ borderLeft: isReschedule ? '4px solid var(--accent)' : '4px solid var(--primary)', marginBottom: '1rem' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <h4 style={{ margin: 0, fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          {studentName} 
          {isReschedule && <span className="tag warning"><AlertTriangle size={12}/> Reschedule Requested</span>}
        </h4>
        
        <div style={{ display: 'flex', gap: '1.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
          <span className="flex-center gap-2"><BookOpen size={16}/> {session.subject}</span>
          <span className="flex-center gap-2"><Calendar size={16}/> {session.date}</span>
          <span className="flex-center gap-2"><Clock size={16}/> {session.time}</span>
        </div>

        {isReschedule && (
          <p style={{ fontSize: '0.85rem', color: 'var(--text-main)', background: '#F9FAFB', padding: '0.5rem', borderRadius: '4px', marginTop: '0.5rem' }}>
            Reason: {session.rescheduleReason}
          </p>
        )}
      </div>

      <div style={{ flexShrink: 0, minWidth: '150px', textAlign: 'right' }}>
        {isReschedule ? (
          <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
            <button className="btn" style={{ background: '#D1FAE5', color: 'var(--secondary)' }} onClick={() => handleReschedule(session.id, 'approve')}>Approve</button>
            <button className="btn btn-danger" onClick={() => handleReschedule(session.id, 'reject')}>Reject</button>
          </div>
        ) : isReporting ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', textAlign: 'left' }}>
            <textarea className="form-input" rows="3" placeholder="Write the session report here..." value={reportText} onChange={e => setReportText(e.target.value)} style={{ width: '100%', minWidth: '300px' }} autoFocus></textarea>
            <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
              <button className="btn" style={{ background: '#F3F4F6' }} onClick={() => setIsReporting(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleSubmitReport} disabled={!reportText.trim()}><CheckCircle size={16}/> Submit Report</button>
            </div>
          </div>
        ) : session.status === 'completed' ? (
          <div className="flex-center gap-2" style={{ color: 'var(--secondary)' }}><CheckCircle size={16}/> Completed</div>
        ) : variant === 'studentInfo' ? (
          <button className="btn btn-secondary" onClick={() => setIsReporting(true)}>
            <FileText size={16}/> Submit Report
          </button>
        ) : (
          <button className="btn btn-secondary" onClick={() => alert(`Joining Virtual Classroom for ${session.subject}...`)}>
            Join Meeting
          </button>
        )}
      </div>
    </div>
  );
};

export default SessionCard;
