import React from 'react';
import { usePortal } from '../context/PortalContext';
import StudentCard from '../components/StudentCard';
import SessionCard from '../components/SessionCard';
import { TrendingUp, Users, CalendarCheck, AlertCircle } from 'lucide-react';

const Dashboard = () => {
  const { mentor, students, sessions } = usePortal();

  const assignedStudents = students;
  const upcomingSessions = sessions.filter(s => s.status === 'scheduled');
  const rescheduleRequests = sessions.filter(s => s.status === 'reschedule_requested');

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
      <header>
        <h1 className="text-gradient">Welcome back, {mentor.name}</h1>
        <p>Here is your performance overview and schedule for today.</p>
      </header>

      {/* Performance Metrics */}
      <section className="grid-3" style={{ gap: '1.5rem' }}>
        <div className="glass-card flex-center" style={{ flexDirection: 'column', padding: '2rem 1rem' }}>
          <div style={{ background: 'var(--primary)', color: 'white', padding: '1rem', borderRadius: '50%', marginBottom: '1rem' }}>
            <CalendarCheck size={32} />
          </div>
          <h2 style={{ fontSize: '2rem', margin: 0 }}>{mentor.performance.totalSessions}</h2>
          <p>Total Sessions Delivered</p>
        </div>

        <div className="glass-card flex-center" style={{ flexDirection: 'column', padding: '2rem 1rem' }}>
          <div style={{ background: 'var(--secondary)', color: 'white', padding: '1rem', borderRadius: '50%', marginBottom: '1rem' }}>
            <Users size={32} />
          </div>
          <h2 style={{ fontSize: '2rem', margin: 0 }}>{mentor.performance.attendance}%</h2>
          <p>Student Attendance Rate</p>
        </div>

        <div className="glass-card flex-center" style={{ flexDirection: 'column', padding: '2rem 1rem' }}>
          <div style={{ background: 'var(--accent)', color: 'white', padding: '1rem', borderRadius: '50%', marginBottom: '1rem' }}>
            <TrendingUp size={32} />
          </div>
          <h2 style={{ fontSize: '2rem', margin: 0, color: 'var(--secondary)' }}>{mentor.performance.studentImprovementTrend}</h2>
          <p>Avg Student Improvement</p>
        </div>
      </section>

      <div className="grid-2" style={{ gap: '2.5rem' }}>
        {/* Left Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <section>
            <div className="flex-between">
              <h2>My Students</h2>
              <span className="tag primary">{assignedStudents.length} Assigned</span>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem', marginTop: '1rem' }}>
              {assignedStudents.map(student => (
                <StudentCard key={student.id} student={student} />
              ))}
            </div>
          </section>
        </div>

        {/* Right Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {rescheduleRequests.length > 0 && (
            <section>
              <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent)' }}>
                <AlertCircle size={24} /> Action Required
              </h2>
              {rescheduleRequests.map(req => {
                const sName = students.find(s => s.id === req.student_id)?.name;
                return <SessionCard key={req.id} session={req} studentName={sName} />;
              })}
            </section>
          )}

          <section>
            <h2>Upcoming Sessions</h2>
            {upcomingSessions.length > 0 ? (
              upcomingSessions.map(session => {
                const sName = students.find(s => s.id === session.student_id)?.name;
                return <SessionCard key={session.id} session={session} studentName={sName} />;
              })
            ) : (
              <div className="glass-card flex-center" style={{ minHeight: '150px' }}>
                <p>No upcoming sessions.</p>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
