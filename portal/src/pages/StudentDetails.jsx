import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { usePortal } from '../context/PortalContext';
import { ArrowLeft, Award, Activity, BookOpen, Clock, AlertTriangle } from 'lucide-react';
import BookingForm from '../components/BookingForm';
import SessionCard from '../components/SessionCard';

const StudentDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { students, sessions } = usePortal();

  const student = students.find(s => s.id === id);
  const studentSessions = sessions.filter(s => s.student_id === id);

  const [showBooking, setShowBooking] = useState(false);

  if (!student) {
    return <div className="animate-fade-in"><p>Student not found <button className="btn btn-secondary" onClick={()=>navigate('/dashboard')}>Go Back</button></p></div>;
  }

  // Quiz Trend Logic (Green = improving, Amber = stable, Red = declining)
  let trendColor = 'amber';
  let trendText = 'Stable';
  const lastScore = student.quizScores[student.quizScores.length - 1];
  const prevScore = student.quizScores[student.quizScores.length - 2];

  if (lastScore > prevScore) {
    trendColor = 'green';
    trendText = 'Improving';
  } else if (lastScore < prevScore) {
    trendColor = 'red';
    trendText = 'Declining';
  }

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <header className="flex-between">
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <button className="btn" style={{ background: '#F3F4F6', border: '1px solid var(--border)' }} onClick={() => navigate('/dashboard')}>
            <ArrowLeft size={18} />
          </button>
          <h1 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            {student.name} <span className={`tag ${student.missedSessions > 1 ? 'danger' : 'success'}`}>{student.class}</span>
          </h1>
        </div>
        <div className="flex-center gap-2 glass-card" style={{ padding: '0.5rem 1rem', background: 'rgba(245, 158, 11, 0.1)', color: 'var(--accent)' }}>
            <Award size={20} />
            <span style={{ fontWeight: 'bold' }}>{student.points} pts</span>
        </div>
      </header>

      {student.missedSessions >= 2 && (
         <div className="glass-card flex-between" style={{ background: '#FEF2F2', borderLeft: '4px solid var(--danger)' }}>
           <div className="flex-center gap-2" style={{ color: 'var(--danger)' }}>
             <AlertTriangle size={20} />
             <strong>Risk Alert Formulated!</strong> 
             <span>This student has missed {student.missedSessions} recent sessions. Early intervention needed.</span>
           </div>
         </div>
      )}

      <div className="grid-2" style={{ gap: '2rem' }}>
        <section style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div className="glass-card">
            <h2 className="flex-center gap-2" style={{ justifyContent: 'flex-start' }}><Activity size={20}/> Performance & Progress</h2>
            
            <div className="flex-between" style={{ background: '#F9FAFB', padding: '1.5rem', borderRadius: '8px', border: '1px solid var(--border)', marginTop: '1rem' }}>
               <div>
                 <p style={{ margin: 0, fontWeight: 500 }}>Recent Quiz Trend</p>
                 <div className="flex-center gap-2" style={{ marginTop: '0.5rem' }}>
                   <div className={`indicator ${trendColor}`}></div>
                   <span style={{ fontWeight: 600, fontSize: '1.2rem', textTransform: 'capitalize' }}>{trendText}</span>
                 </div>
               </div>
               
               <div style={{ textAlign: 'right' }}>
                  <p style={{ margin: 0, fontWeight: 500 }}>Last Score</p>
                  <h3 style={{ margin: 0, color: 'var(--primary)', fontSize: '1.5rem' }}>{lastScore}%</h3>
               </div>
            </div>

            <h3 style={{ marginTop: '1.5rem' }}>Badges Earned</h3>
            {student.badges.length > 0 ? (
               <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                 {student.badges.map(b => (
                   <span key={b} className="tag success flex-center gap-2"><Award size={14} /> {b}</span>
                 ))}
               </div>
            ) : <p>No badges earned yet.</p>}
          </div>

          <div className="glass-card">
            <h2 className="flex-center gap-2" style={{ justifyContent: 'flex-start' }}><Activity size={20}/> Overall Performance Summary</h2>
            <p style={{ marginTop: '1rem', lineHeight: '1.6', background: '#F9FAFB', padding: '1rem', borderRadius: '8px', borderLeft: '4px solid var(--primary)' }}>
              {student.overall_performance || "No performance summary available yet."}
            </p>
          </div>

          <div className="glass-card">
            <h2 className="flex-center gap-2" style={{ justifyContent: 'flex-start' }}><BookOpen size={20}/> Areas of Focus</h2>
            <p>Topics requiring attention based on quiz performance.</p>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '1rem' }}>
              {student.weak_subjects.map(sub => (
                <span key={sub} className="tag warning flex-center gap-2" style={{ fontSize: '1rem', padding: '0.5rem 1rem' }}>
                  <AlertTriangle size={14} /> {sub}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
           <div className="glass-card">
             <div className="flex-between" style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--border)', paddingBottom: '1rem' }}>
               <h2>Session Booking</h2>
               <button className="btn btn-primary" onClick={() => setShowBooking(!showBooking)}>
                  <Clock size={16} /> {showBooking ? 'Cancel Booking' : 'Book Session'}
               </button>
             </div>

             {showBooking ? (
                <BookingForm student={student} onComplete={() => setShowBooking(false)}/>
             ) : (
                <>
                  <h3>History & Upcoming</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
                    {studentSessions.length > 0 ? studentSessions.map(sess => (
                        <SessionCard key={sess.id} session={sess} studentName={student.name} variant="studentInfo" />
                    )) : <p>No session history available.</p>}
                  </div>
                </>
             )}
           </div>
        </section>
      </div>
    </div>
  );
};

export default StudentDetails;
