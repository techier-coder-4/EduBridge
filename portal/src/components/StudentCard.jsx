import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, ChevronRight, Award } from 'lucide-react';

const StudentCard = ({ student }) => {
  const navigate = useNavigate();

  // Determine risk level based on scores & missed sessions
  const lastScore = student.quizScores[student.quizScores.length - 1] || 0;
  const prevScore = student.quizScores[student.quizScores.length - 2] || 0;
  
  let riskLevel = 'green';
  let riskText = 'On Track';
  if (student.missedSessions >= 2 || (lastScore < 60 && lastScore < prevScore)) {
    riskLevel = 'red';
    riskText = 'At Risk';
  } else if (lastScore < 70) {
    riskLevel = 'amber';
    riskText = 'Needs Attention';
  }

  return (
    <div className="glass-card animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div className="flex-between">
        <h3 style={{ margin: 0 }}>{student.name}</h3>
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{riskText}</span>
          <div className={`indicator ${riskLevel}`}></div>
        </div>
      </div>
      
      <div>
        <p style={{ fontSize: '0.85rem' }}>Class: <strong>{student.class}</strong></p>
        <div style={{ marginTop: '0.5rem', display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          {student.weak_subjects.map(sub => (
            <span key={sub} className="tag warning" style={{ fontSize: '0.75rem' }}>{sub}</span>
          ))}
        </div>
      </div>

      <div className="flex-between" style={{ marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid var(--border)' }}>
        <div className="flex-center gap-2" style={{ color: 'var(--accent)' }}>
          <Award size={16} /> 
          <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{student.points} pts</span>
        </div>
        <button 
          className="btn btn-primary" 
          style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }}
          onClick={() => navigate(`/student/${student.id}`)}
        >
          View Details <ChevronRight size={14} />
        </button>
      </div>
    </div>
  );
};

export default StudentCard;
