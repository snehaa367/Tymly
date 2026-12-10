import React, { createContext, useContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import {
  INITIAL_LECTURES,
  INITIAL_REMINDERS,
  INITIAL_ATTENDANCE,
  INITIAL_LEAVES,
  INITIAL_ANNOUNCEMENTS,
  INITIAL_COMMUNITY_POSTS,
  INITIAL_MEMBERS,
  INITIAL_DEPARTMENTS,
  INITIAL_HOLIDAYS,
  INITIAL_STUDENTS,
  INITIAL_FACULTY_MEMBERS,
  INITIAL_SUBJECTS,
  INITIAL_CLASSROOMS,
  INITIAL_ROLL_CALLS,
} from '../data/mockData';

const ScheduleContext = createContext();

// Helper to convert "HH:MM" to minutes from midnight
export const timeToMinutes = (timeStr) => {
  if (!timeStr) return 0;
  const [hours, minutes] = timeStr.split(':').map(Number);
  return hours * 60 + (minutes || 0);
};

// Simple web audio beep for sound alerts
const playAlertSound = () => {
  try {
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(587.33, audioCtx.currentTime); // D5
    osc.frequency.exponentialRampToValueAtTime(880, audioCtx.currentTime + 0.15); // A5
    gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.3);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.3);
  } catch (e) {
    // Audio context not allowed or failed, non-blocking
  }
};

export const ScheduleProvider = ({ children }) => {
  // 1. Lectures
  const [lectures, setLectures] = useState(() => {
    const saved = localStorage.getItem('tymly_lectures');
    return saved ? JSON.parse(saved) : INITIAL_LECTURES;
  });

  // 2. Reminders
  const [reminders, setReminders] = useState(() => {
    const saved = localStorage.getItem('tymly_reminders');
    return saved ? JSON.parse(saved) : INITIAL_REMINDERS;
  });

  // 3. Attendance
  const [attendance, setAttendance] = useState(() => {
    const saved = localStorage.getItem('tymly_attendance');
    return saved ? JSON.parse(saved) : INITIAL_ATTENDANCE;
  });

  // 4. Leaves
  const [leaves, setLeaves] = useState(() => {
    const saved = localStorage.getItem('tymly_leaves');
    return saved ? JSON.parse(saved) : INITIAL_LEAVES;
  });

  // 5. Announcements
  const [announcements, setAnnouncements] = useState(() => {
    const saved = localStorage.getItem('tymly_announcements');
    return saved ? JSON.parse(saved) : INITIAL_ANNOUNCEMENTS;
  });

  // 6. Community Posts
  const [communityPosts, setCommunityPosts] = useState(() => {
    const saved = localStorage.getItem('tymly_community');
    return saved ? JSON.parse(saved) : INITIAL_COMMUNITY_POSTS;
  });

  // 7. Admin Members
  const [members, setMembers] = useState(() => {
    const saved = localStorage.getItem('tymly_members');
    return saved ? JSON.parse(saved) : INITIAL_MEMBERS;
  });

  // 9. Departments
  const [departments, setDepartments] = useState(() => {
    const saved = localStorage.getItem('tymly_departments');
    return saved ? JSON.parse(saved) : INITIAL_DEPARTMENTS;
  });

  // 10. Holidays
  const [holidays, setHolidays] = useState(() => {
    const saved = localStorage.getItem('tymly_holidays');
    return saved ? JSON.parse(saved) : INITIAL_HOLIDAYS;
  });

  // 11. Students List
  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem('tymly_students');
    return saved ? JSON.parse(saved) : INITIAL_STUDENTS;
  });

  // 12. Faculty Members Directory
  const [facultyMembers, setFacultyMembers] = useState(() => {
    const saved = localStorage.getItem('tymly_faculty_members');
    return saved ? JSON.parse(saved) : INITIAL_FACULTY_MEMBERS;
  });

  // 13. Academic Subjects
  const [subjects, setSubjects] = useState(() => {
    const saved = localStorage.getItem('tymly_subjects');
    return saved ? JSON.parse(saved) : INITIAL_SUBJECTS;
  });

  // 14. Classrooms & Labs
  const [classrooms, setClassrooms] = useState(() => {
    const saved = localStorage.getItem('tymly_classrooms');
    return saved ? JSON.parse(saved) : INITIAL_CLASSROOMS;
  });

  // 15. Roll Calls / Class Attendance Sessions
  const [rollCalls, setRollCalls] = useState(() => {
    const saved = localStorage.getItem('tymly_roll_calls');
    return saved ? JSON.parse(saved) : INITIAL_ROLL_CALLS;
  });

  // 11. System Notifications
  const [notifications, setNotifications] = useState([
    {
      id: 'nt_1',
      title: 'Upcoming Lecture in 45 mins',
      message: 'Distributed Systems & Cloud Computing in Hall B-204.',
      time: 'Just now',
      unread: true,
      type: 'lecture',
    },
    {
      id: 'nt_2',
      title: 'New Announcement Published',
      message: 'Mid-Term Examinations Schedule & Room Allotment Fall 2026.',
      time: '1h ago',
      unread: true,
      type: 'announcement',
    },
    {
      id: 'nt_3',
      title: 'Attendance Alert',
      message: 'Algorithms & Complexity attendance is at 76.6% (minimum required: 75%).',
      time: 'Yesterday',
      unread: false,
      type: 'attendance',
    },
  ]);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('tymly_lectures', JSON.stringify(lectures));
  }, [lectures]);
  useEffect(() => {
    localStorage.setItem('tymly_reminders', JSON.stringify(reminders));
  }, [reminders]);
  useEffect(() => {
    localStorage.setItem('tymly_attendance', JSON.stringify(attendance));
  }, [attendance]);
  useEffect(() => {
    localStorage.setItem('tymly_leaves', JSON.stringify(leaves));
  }, [leaves]);
  useEffect(() => {
    localStorage.setItem('tymly_announcements', JSON.stringify(announcements));
  }, [announcements]);
  useEffect(() => {
    localStorage.setItem('tymly_community', JSON.stringify(communityPosts));
  }, [communityPosts]);
  useEffect(() => {
    localStorage.setItem('tymly_members', JSON.stringify(members));
  }, [members]);
  useEffect(() => {
    localStorage.setItem('tymly_departments', JSON.stringify(departments));
  }, [departments]);
  useEffect(() => {
    localStorage.setItem('tymly_holidays', JSON.stringify(holidays));
  }, [holidays]);
  useEffect(() => {
    localStorage.setItem('tymly_students', JSON.stringify(students));
  }, [students]);
  useEffect(() => {
    localStorage.setItem('tymly_faculty_members', JSON.stringify(facultyMembers));
  }, [facultyMembers]);
  useEffect(() => {
    localStorage.setItem('tymly_subjects', JSON.stringify(subjects));
  }, [subjects]);
  useEffect(() => {
    localStorage.setItem('tymly_classrooms', JSON.stringify(classrooms));
  }, [classrooms]);
  useEffect(() => {
    localStorage.setItem('tymly_roll_calls', JSON.stringify(rollCalls));
  }, [rollCalls]);

  // -------------------------------------------------------------
  // CONFLICT DETECTION ALGORITHM
  // -------------------------------------------------------------
  const checkLectureConflict = (candidate, excludeLectureId = null) => {
    const candidateDay = candidate.day;
    const candidateStart = timeToMinutes(candidate.startTime);
    const candidateEnd = timeToMinutes(candidate.endTime);

    if (candidateEnd <= candidateStart) {
      return {
        hasConflict: true,
        reason: 'End time must be after the start time.',
        conflictingLecture: null,
      };
    }

    const sameDayLectures = lectures.filter(
      (l) => l.day.toLowerCase() === candidateDay.toLowerCase() && l.id !== excludeLectureId
    );

    for (const existing of sameDayLectures) {
      const existingStart = timeToMinutes(existing.startTime);
      const existingEnd = timeToMinutes(existing.endTime);

      const hasOverlap = candidateStart < existingEnd && candidateEnd > existingStart;

      if (hasOverlap) {
        return {
          hasConflict: true,
          conflictingLecture: existing,
          reason: `Schedule conflict with "${existing.subject}" (${existing.code}) scheduled from ${existing.startTime} to ${existing.endTime} in ${existing.room}.`,
        };
      }
    }

    return {
      hasConflict: false,
      conflictingLecture: null,
      reason: '',
    };
  };

  // Lecture Actions
  const addLecture = (lectureData) => {
    const conflict = checkLectureConflict(lectureData);
    if (conflict.hasConflict) {
      return { success: false, conflict };
    }

    const newLecture = {
      ...lectureData,
      id: `lec_${Date.now()}`,
      color: lectureData.color || '#4F46E5',
      colorLight: lectureData.colorLight || '#EEF2FF',
    };

    setLectures((prev) => [...prev, newLecture]);
    toast.success(`Lecture added: ${newLecture.subject}`);
    return { success: true, lecture: newLecture };
  };

  const updateLecture = (id, updatedData) => {
    const conflict = checkLectureConflict(updatedData, id);
    if (conflict.hasConflict) {
      return { success: false, conflict };
    }

    setLectures((prev) =>
      prev.map((lec) => (lec.id === id ? { ...lec, ...updatedData } : lec))
    );
    toast.success('Lecture schedule updated successfully.');
    return { success: true };
  };

  const deleteLecture = (id) => {
    const target = lectures.find((l) => l.id === id);
    setLectures((prev) => prev.filter((lec) => lec.id !== id));
    toast.success(`Removed "${target?.subject || 'Lecture'}" from timetable.`);
  };

  // Reminder Actions
  const addReminder = (data) => {
    const newRem = {
      ...data,
      id: `rem_${Date.now()}`,
      completed: false,
    };
    setReminders((prev) => [newRem, ...prev]);
    toast.success('Reminder scheduled successfully.');
    if (newRem.soundAlert) playAlertSound();
  };

  const toggleReminderComplete = (id) => {
    setReminders((prev) =>
      prev.map((r) => {
        if (r.id === id) {
          const nextState = !r.completed;
          if (nextState) toast.success('Reminder marked as completed! 🎉');
          return { ...r, completed: nextState };
        }
        return r;
      })
    );
  };

  const deleteReminder = (id) => {
    setReminders((prev) => prev.filter((r) => r.id !== id));
    toast.success('Reminder deleted.');
  };

  // Attendance Actions
  const recordAttendance = (subjectCode, status) => {
    setAttendance((prev) =>
      prev.map((item) => {
        if (item.subjectCode === subjectCode) {
          const newTotal = item.totalClasses + 1;
          const newAttended = status === 'present' ? item.attended + 1 : item.attended;
          const newPercentage = Number(((newAttended / newTotal) * 100).toFixed(1));
          const newHistory = [
            { date: new Date().toISOString().split('T')[0], status },
            ...item.history,
          ];
          return {
            ...item,
            totalClasses: newTotal,
            attended: newAttended,
            percentage: newPercentage,
            history: newHistory,
          };
        }
        return item;
      })
    );
    toast.success(`Recorded attendance as ${status.toUpperCase()} for ${subjectCode}.`);
  };

  // Leave Actions
  const applyForLeave = (leaveData) => {
    const newLeave = {
      ...leaveData,
      id: `lv_${Date.now()}`,
      status: 'Pending',
      appliedDate: new Date().toISOString().split('T')[0],
      reviewedBy: null,
      reviewComment: null,
    };
    setLeaves((prev) => [newLeave, ...prev]);
    toast.success('Leave application submitted for approval.');
    return newLeave;
  };

  const reviewLeave = (leaveId, status, reviewerName, comment) => {
    setLeaves((prev) =>
      prev.map((lv) =>
        lv.id === leaveId
          ? {
              ...lv,
              status,
              reviewedBy: reviewerName,
              reviewComment: comment,
            }
          : lv
      )
    );
    toast.success(`Leave request #${leaveId.slice(-4)} ${status}.`);
  };

  // Announcement Actions
  const createAnnouncement = (data) => {
    const newAnn = {
      ...data,
      id: `ann_${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
    };
    setAnnouncements((prev) => [newAnn, ...prev]);
    toast.success('Announcement broadcasted to campus.');
  };

  const deleteAnnouncement = (id) => {
    setAnnouncements((prev) => prev.filter((a) => a.id !== id));
    toast.success('Announcement deleted.');
  };

  // Community Actions
  const createCommunityPost = (postData) => {
    const newPost = {
      ...postData,
      id: `post_${Date.now()}`,
      timeAgo: 'Just now',
      likes: 0,
      replies: [],
    };
    setCommunityPosts((prev) => [newPost, ...prev]);
    toast.success('Discussion topic posted!');
  };

  const addCommunityReply = (postId, replyData) => {
    setCommunityPosts((prev) =>
      prev.map((post) => {
        if (post.id === postId) {
          return {
            ...post,
            replies: [
              ...post.replies,
              {
                id: `rep_${Date.now()}`,
                ...replyData,
                timeAgo: 'Just now',
              },
            ],
          };
        }
        return post;
      })
    );
    toast.success('Reply submitted.');
  };

  const toggleCommunityLike = (postId) => {
    setCommunityPosts((prev) =>
      prev.map((p) => (p.id === postId ? { ...p, likes: p.likes + 1 } : p))
    );
  };

  // Admin Member Actions
  const addMember = (memberData) => {
    const newMember = {
      ...memberData,
      id: `m_${Date.now()}`,
      status: 'Active',
      enrolled: new Date().getFullYear().toString(),
    };
    setMembers((prev) => [...prev, newMember]);
    toast.success(`Member added: ${newMember.name}`);
  };

  const deleteMember = (id) => {
    setMembers((prev) => prev.filter((m) => m.id !== id));
    toast.success('Member removed from registry.');
  };

  // Student CRUD
  const addStudent = (studentData) => {
    const newStudent = {
      ...studentData,
      id: `std_${Date.now()}`,
      status: 'Active',
      attendance: studentData.attendance || 85.0,
      gpa: studentData.gpa || 3.5,
      avatar: studentData.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
      enrolledYear: new Date().getFullYear(),
    };
    setStudents((prev) => [newStudent, ...prev]);
    toast.success(`Student ${newStudent.name} enrolled successfully.`);
    return newStudent;
  };

  const updateStudent = (id, updates) => {
    setStudents((prev) =>
      prev.map((s) => (s.id === id ? { ...s, ...updates } : s))
    );
    toast.success('Student profile updated.');
  };

  const deleteStudent = (id) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
    toast.success('Student record removed.');
  };

  // Faculty CRUD
  const addFacultyMember = (facultyData) => {
    const newFaculty = {
      ...facultyData,
      id: `fac_${Date.now()}`,
      weeklyLoad: facultyData.weeklyLoad || 14,
      assignedSubjects: facultyData.assignedSubjects || [],
      availability: facultyData.availability || 'Mon-Fri: 09:00 - 17:00',
      avatar: facultyData.avatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
    };
    setFacultyMembers((prev) => [newFaculty, ...prev]);
    toast.success(`Faculty ${newFaculty.name} appointed successfully.`);
    return newFaculty;
  };

  const updateFacultyMember = (id, updates) => {
    setFacultyMembers((prev) =>
      prev.map((f) => (f.id === id ? { ...f, ...updates } : f))
    );
    toast.success('Faculty profile updated.');
  };

  const deleteFacultyMember = (id) => {
    setFacultyMembers((prev) => prev.filter((f) => f.id !== id));
    toast.success('Faculty record removed.');
  };

  // Department CRUD
  const addDepartment = (deptData) => {
    const newDept = {
      ...deptData,
      id: `dep_${Date.now()}`,
      facultyCount: deptData.facultyCount || 10,
      studentCount: deptData.studentCount || 150,
    };
    setDepartments((prev) => [...prev, newDept]);
    toast.success(`Department ${newDept.name} created.`);
    return newDept;
  };

  const updateDepartment = (id, updates) => {
    setDepartments((prev) =>
      prev.map((d) => (d.id === id ? { ...d, ...updates } : d))
    );
    toast.success('Department updated.');
  };

  const deleteDepartment = (id) => {
    setDepartments((prev) => prev.filter((d) => d.id !== id));
    toast.success('Department removed.');
  };

  // Subject CRUD
  const addSubject = (subData) => {
    const newSubject = {
      ...subData,
      id: `sub_${Date.now()}`,
      totalLectures: subData.totalLectures || 30,
      syllabusProgress: subData.syllabusProgress || 0,
    };
    setSubjects((prev) => [...prev, newSubject]);
    toast.success(`Subject ${newSubject.code}: ${newSubject.name} added.`);
    return newSubject;
  };

  const updateSubject = (id, updates) => {
    setSubjects((prev) =>
      prev.map((sub) => (sub.id === id ? { ...sub, ...updates } : sub))
    );
    toast.success('Subject details updated.');
  };

  const deleteSubject = (id) => {
    setSubjects((prev) => prev.filter((sub) => sub.id !== id));
    toast.success('Subject removed.');
  };

  // Classroom Toggle
  const toggleClassroomStatus = (id) => {
    setClassrooms((prev) =>
      prev.map((rm) => (rm.id === id ? { ...rm, isAvailable: !rm.isAvailable } : rm))
    );
    toast.success('Classroom availability updated.');
  };

  // Faculty Roll-Call Class Attendance (Updates shared student records in LocalStorage)
  const saveClassAttendance = (subjectCode, section, date, studentStatusMap, markedBy) => {
    const existingIndex = rollCalls.findIndex(
      (rc) => rc.subjectCode === subjectCode && rc.section === section && rc.date === date
    );

    const subObj = subjects.find((s) => s.code === subjectCode);
    const subjectName = subObj ? subObj.name : subjectCode;

    const newRollCall = {
      id: existingIndex >= 0 ? rollCalls[existingIndex].id : `rc_${Date.now()}`,
      date,
      subjectCode,
      subjectName,
      section,
      markedBy: markedBy || 'Prof. Priya Mehta',
      records: studentStatusMap,
    };

    let updatedRollCalls;
    if (existingIndex >= 0) {
      updatedRollCalls = [...rollCalls];
      updatedRollCalls[existingIndex] = newRollCall;
    } else {
      updatedRollCalls = [newRollCall, ...rollCalls];
    }
    setRollCalls(updatedRollCalls);

    // Update Student Aarav Sharma's attendance in `attendance` state dynamically
    const aaravStatus = studentStatusMap['usr_student_01'];
    if (aaravStatus) {
      setAttendance((prev) =>
        prev.map((item) => {
          if (item.subjectCode !== subjectCode) return item;
          const existingHistoryIdx = item.history.findIndex((h) => h.date === date);
          let newHistory = [...item.history];
          let newAttended = item.attended;
          let newTotal = item.totalClasses;

          if (existingHistoryIdx >= 0) {
            const oldStatus = newHistory[existingHistoryIdx].status;
            newHistory[existingHistoryIdx] = { date, status: aaravStatus };
            if (oldStatus !== 'present' && aaravStatus === 'present') {
              newAttended += 1;
            } else if (oldStatus === 'present' && aaravStatus !== 'present') {
              newAttended = Math.max(0, newAttended - 1);
            }
          } else {
            newHistory = [{ date, status: aaravStatus }, ...newHistory];
            newTotal += 1;
            if (aaravStatus === 'present') newAttended += 1;
          }

          const newPercentage = Number(((newAttended / newTotal) * 100).toFixed(1));
          return {
            ...item,
            totalClasses: newTotal,
            attended: newAttended,
            percentage: newPercentage,
            history: newHistory,
          };
        })
      );
    }

    // Update individual students' recorded attendance percentage
    setStudents((prev) =>
      prev.map((std) => {
        const status = studentStatusMap[std.id];
        if (!status) return std;
        const delta = status === 'present' ? +0.6 : -1.4;
        const newRate = Number(Math.max(50, Math.min(100, std.attendance + delta)).toFixed(1));
        return { ...std, attendance: newRate };
      })
    );

    toast.success(`Attendance saved for ${subjectCode} (${section})! Student records synchronized.`);
    playAlertSound();
    return true;
  };

  // Reset to original demo data
  const resetToDefaults = () => {
    setLectures(INITIAL_LECTURES);
    setReminders(INITIAL_REMINDERS);
    setAttendance(INITIAL_ATTENDANCE);
    setLeaves(INITIAL_LEAVES);
    setAnnouncements(INITIAL_ANNOUNCEMENTS);
    setCommunityPosts(INITIAL_COMMUNITY_POSTS);
    setMembers(INITIAL_MEMBERS);
    setDepartments(INITIAL_DEPARTMENTS);
    setHolidays(INITIAL_HOLIDAYS);
    setStudents(INITIAL_STUDENTS);
    setFacultyMembers(INITIAL_FACULTY_MEMBERS);
    setSubjects(INITIAL_SUBJECTS);
    setClassrooms(INITIAL_CLASSROOMS);
    setRollCalls(INITIAL_ROLL_CALLS);
    toast.success('All demo data reset to default successfully!');
  };

  // Notifications
  const markNotificationAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, unread: false } : n))
    );
  };

  const markAllNotificationsAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
    toast.success('All notifications marked as read.');
  };

  return (
    <ScheduleContext.Provider
      value={{
        lectures,
        reminders,
        attendance,
        leaves,
        announcements,
        communityPosts,
        members,
        departments,
        holidays,
        students,
        facultyMembers,
        subjects,
        classrooms,
        rollCalls,
        notifications,
        checkLectureConflict,
        addLecture,
        updateLecture,
        deleteLecture,
        addReminder,
        toggleReminderComplete,
        deleteReminder,
        recordAttendance,
        saveClassAttendance,
        applyForLeave,
        reviewLeave,
        createAnnouncement,
        deleteAnnouncement,
        createCommunityPost,
        addCommunityReply,
        toggleCommunityLike,
        addMember,
        deleteMember,
        addStudent,
        updateStudent,
        deleteStudent,
        addFacultyMember,
        updateFacultyMember,
        deleteFacultyMember,
        addDepartment,
        updateDepartment,
        deleteDepartment,
        addSubject,
        updateSubject,
        deleteSubject,
        toggleClassroomStatus,
        resetToDefaults,
        markNotificationAsRead,
        markAllNotificationsAsRead,
        playAlertSound,
      }}
    >
      {children}
    </ScheduleContext.Provider>
  );
};

export const useSchedule = () => {
  const context = useContext(ScheduleContext);
  if (!context) {
    throw new Error('useSchedule must be used within a ScheduleProvider');
  }
  return context;
};
