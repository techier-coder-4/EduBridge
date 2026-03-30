import React, { createContext, useState, useContext } from 'react';
import { initialMentor, initialStudents, initialSessions, initialAvailability } from '../data/mockData';

const PortalContext = createContext();

export const usePortal = () => useContext(PortalContext);

export const PortalProvider = ({ children }) => {
  const [mentor, setMentor] = useState(initialMentor);
  const [students, setStudents] = useState(initialStudents);
  const [sessions, setSessions] = useState(initialSessions);
  const [availability, setAvailability] = useState(initialAvailability);

  const updateMentorProfile = (updatedData) => {
    setMentor(prev => ({ ...prev, ...updatedData }));
  };

  const addAvailability = (date, slot) => {
    setAvailability(prev => {
      const existingSlots = prev[date] || [];
      if (!existingSlots.includes(slot)) {
        return { ...prev, [date]: [...existingSlots, slot].sort() };
      }
      return prev;
    });
  };

  const bookSession = (bookingData) => {
    // Check for duplicate constraint (same student, same time)
    const isDuplicate = sessions.some(s => 
      s.student_id === bookingData.student_id && 
      s.date === bookingData.date && 
      s.time === bookingData.time
    );

    if (isDuplicate) {
      throw new Error("This slot is already booked for this student. Please choose another time.");
    }

    const newSession = {
      id: `sess-${Date.now()}`,
      mentor_id: mentor.id,
      status: 'scheduled',
      ...bookingData
    };

    setSessions([...sessions, newSession]);
  };

  const handleReschedule = (sessionId, action) => {
    setSessions(prev => prev.map(s => {
      if (s.id === sessionId) {
        if (action === 'approve') {
           return { ...s, status: 'scheduled' };
        } else if (action === 'reject') {
           return { ...s, status: 'scheduled' };
        }
      }
      return s;
    }));
  };

  const addStudentReport = (studentId, reportText, sessionId) => {
    // 1. Update the student's overall performance with the new report
    setStudents(prev => prev.map(s => {
      if (s.id === studentId) {
        const currentDate = new Date().toLocaleDateString();
        const prefix = s.overall_performance ? s.overall_performance + "\n\n" : "";
        return {
          ...s,
          overall_performance: prefix + `[${currentDate}]: ${reportText}`
        };
      }
      return s;
    }));

    // 2. Mark session as completed so it drops off the upcoming list
    setSessions(prev => prev.map(s => {
      if (s.id === sessionId) {
        return { ...s, status: 'completed' };
      }
      return s;
    }));
  };

  const value = {
    mentor,
    students,
    sessions,
    availability,
    updateMentorProfile,
    addAvailability,
    bookSession,
    handleReschedule,
    addStudentReport
  };

  return (
    <PortalContext.Provider value={value}>
      {children}
    </PortalContext.Provider>
  );
};
