import React, { useState, useEffect } from "react";

const TaskHistory = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  const [tasks, setTasks] = useState([]);
  const [loginDays, setLoginDays] = useState([]);
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const handleLogout = () => {
    localStorage.removeItem('user');
    window.location.href = "/login";
  };

  // Fetch tasks from API
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const response = await fetch("/api/tasks", {
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include"
        });
        
        if (response.ok) {
          const data = await response.json();
          console.log("Fetched tasks:", data); // Debug log
          setTasks(data);
        } else {
          console.error("Failed to fetch tasks:", response.status);
        }
      } catch (error) {
        console.error("Error fetching tasks:", error);
      }
    };

    if (user) {
      fetchTasks();
    }
  }, [user]);

  // Generate calendar data for current month
  useEffect(() => {
    setLoginDays(generateLoginDays()); // Mock data for now
  }, [currentMonth]);

  // Mock function to generate login days (replace with actual API call)
  const generateLoginDays = () => {
    const today = new Date();
    const loginDays = [];
    
    // Only mark today as a login day to prevent color flickering
    // All other days will show as "no activity"
    loginDays.push(today);
    
    return loginDays;
  };

     const updateTaskStatus = async (taskId, newStatus) => {
     try {
       const response = await fetch(`/api/tasks/${taskId}/status`, {
         method: "PUT",
         headers: {
           "Content-Type": "application/json",
         },
         credentials: "include",
         body: JSON.stringify({ status: newStatus })
       });

             if (response.ok) {
         // Refetch all tasks to ensure we have the latest data
         const updatedResponse = await fetch("/api/tasks", {
           headers: {
             "Content-Type": "application/json",
           },
           credentials: "include"
         });
         
         if (updatedResponse.ok) {
           const updatedTasks = await updatedResponse.json();
           setTasks(updatedTasks);
         }
       }
    } catch (error) {
      console.error("Error updating task:", error);
    }
  };

  const deleteTask = async (taskId) => {
    try {
      const response = await fetch(`/api/tasks/${taskId}`, {
        method: "DELETE",
        credentials: "include"
      });

      if (response.ok) {
        setTasks(prev => prev.filter(task => task._id !== taskId));
      }
    } catch (error) {
      console.error("Error deleting task:", error);
    }
  };

     const updateProgress = async (taskId, progress) => {
     try {
       const response = await fetch(`/api/tasks/${taskId}/status`, {
         method: "PUT",
         headers: {
           "Content-Type": "application/json",
         },
         credentials: "include",
         body: JSON.stringify({ progress })
       });

             if (response.ok) {
         // Refetch all tasks to ensure we have the latest data
         const updatedResponse = await fetch("/api/tasks", {
           headers: {
             "Content-Type": "application/json",
           },
           credentials: "include"
         });
         
         if (updatedResponse.ok) {
           const updatedTasks = await updatedResponse.json();
           setTasks(updatedTasks);
         }
       }
    } catch (error) {
      console.error("Error updating progress:", error);
    }
  };

  const navigateMonth = (direction) => {
    setCurrentMonth(prev => {
      const newMonth = new Date(prev);
      if (direction === 'next') {
        newMonth.setMonth(newMonth.getMonth() + 1);
      } else {
        newMonth.setMonth(newMonth.getMonth() - 1);
      }
      return newMonth;
    });
  };

  const getMonthName = (date) => {
    return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  };

  const getDaysInMonth = () => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDay = firstDay.getDay();

    const calendar = [];
    for (let i = 0; i < startingDay; i++) {
      calendar.push(null);
    }
    
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      const isLoginDay = loginDays.some(loginDate => 
        new Date(loginDate).toDateString() === date.toDateString()
      );
      calendar.push({ day, date, isLoginDay });
    }

    return calendar;
  };

  const styles = {
    container: {
      display: "flex",
      maxWidth: "1200px",
      margin: "20px auto",
      padding: "0 20px",
      gap: "20px"
    },
    leftSection: {
      flex: "0 0 65%",
      backgroundColor: "white",
      borderRadius: "12px",
      padding: "25px",
      boxShadow: "0 2px 15px rgba(0,0,0,0.1)"
    },
    rightSection: {
      flex: "0 0 35%",
      backgroundColor: "white",
      borderRadius: "12px",
      padding: "25px",
      boxShadow: "0 2px 15px rgba(0,0,0,0.1)",
      height: "fit-content"
    },
    sectionTitle: {
      fontSize: "24px",
      fontWeight: "bold",
      color: "#333",
      marginBottom: "25px",
      textAlign: "center"
    },
    taskSection: {
      marginBottom: "40px"
    },
    sectionHeader: {
      fontSize: "20px",
      fontWeight: "600",
      color: "#007bff",
      marginBottom: "20px",
      padding: "10px 0",
      borderBottom: "2px solid #e9ecef"
    },
    taskCard: {
      backgroundColor: "#f8f9fa",
      borderRadius: "10px",
      padding: "20px",
      marginBottom: "15px",
      border: "1px solid #e9ecef",
      transition: "all 0.3s ease"
    },

    taskTitle: {
      fontSize: "18px",
      fontWeight: "600",
      color: "#333",
      marginBottom: "8px"
    },
    taskDescription: {
      color: "#666",
      marginBottom: "15px",
      lineHeight: "1.5"
    },
    progressContainer: {
      marginBottom: "15px"
    },
    progressLabel: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "8px"
    },
    progressText: {
      fontSize: "14px",
      color: "#666"
    },
    progressPercentage: {
      fontSize: "14px",
      fontWeight: "600",
      color: "#007bff"
    },
    progressBar: {
      width: "100%",
      height: "12px",
      backgroundColor: "#e9ecef",
      borderRadius: "6px",
      overflow: "hidden"
    },
    progressFill: {
      height: "100%",
      backgroundColor: "#007bff",
      borderRadius: "6px",
      transition: "width 0.3s ease"
    },
    progressInput: {
      width: "100%",
      marginTop: "10px"
    },
    buttonGroup: {
      display: "flex",
      gap: "10px",
      flexWrap: "wrap"
    },
    button: {
      padding: "8px 16px",
      border: "none",
      borderRadius: "6px",
      cursor: "pointer",
      fontSize: "14px",
      fontWeight: "500",
      transition: "all 0.2s ease"
    },
    primaryButton: {
      backgroundColor: "#007bff",
      color: "white"
    },
    primaryButtonHover: {
      backgroundColor: "#0056b3"
    },
    successButton: {
      backgroundColor: "#28a745",
      color: "white"
    },
    successButtonHover: {
      backgroundColor: "#1e7e34"
    },
    dangerButton: {
      backgroundColor: "#dc3545",
      color: "white"
    },
    dangerButtonHover: {
      backgroundColor: "#c82333"
    },
    warningButton: {
      backgroundColor: "#ffc107",
      color: "#212529"
    },
    warningButtonHover: {
      backgroundColor: "#e0a800"
    },
    calendarHeader: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "20px"
    },
    calendarNav: {
      backgroundColor: "transparent",
      border: "none",
      fontSize: "18px",
      cursor: "pointer",
      color: "#007bff",
      padding: "5px 10px",
      borderRadius: "5px",
      transition: "background-color 0.2s ease"
    },
    calendarNavHover: {
      backgroundColor: "#e3f2fd"
    },
    calendarTitle: {
      fontSize: "18px",
      fontWeight: "600",
      color: "#333"
    },
    calendarGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(7, 1fr)",
      gap: "1px"
    },
    calendarDayHeader: {
      textAlign: "center",
      padding: "6px",
      fontSize: "11px",
      fontWeight: "600",
      color: "#666",
      backgroundColor: "#f8f9fa"
    },
    calendarDay: {
      textAlign: "center",
      padding: "6px",
      fontSize: "13px",
      cursor: "pointer",
      borderRadius: "3px",
      transition: "all 0.2s ease"
    },
    calendarDayEmpty: {
      backgroundColor: "transparent"
    },
    calendarDayNormal: {
      backgroundColor: "#34495e",
      color: "white",
      border: "1px solid #2c3e50"
    },
    calendarDayLogin: {
      backgroundColor: "#7DCEA0",
      color: "#2c3e50",
      border: "1px solid #5D9C7F"
    },
    calendarDayToday: {
      backgroundColor: "#007bff",
      color: "white",
      fontWeight: "bold",
      border: "2px solid #0056b3"
    },
    emptyState: {
      textAlign: "center",
      padding: "40px 20px",
      color: "#666"
    },
    emptyIcon: {
      fontSize: "48px",
      marginBottom: "15px",
      opacity: "0.5"
    }
  };

  return (
    <div>
      {/* Navbar */}
      <div style={{ 
        backgroundColor: "#d3d3d3", 
        padding: "15px 20px", 
        borderBottom: "1px solid #c0c0c0",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}>
        <div style={{ fontSize: "18px", fontWeight: "bold", color: "#333" }}>
          {user?.fullName}
        </div>
        <div style={{ display: "flex", gap: "20px" }}>
          <a 
            href="/home" 
            style={{ 
              textDecoration: "none", 
              color: "#333", 
              padding: "8px 16px", 
              borderRadius: "6px", 
              transition: "all 0.2s ease", 
              cursor: "pointer" 
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = "#007bff";
              e.target.style.color = "white";
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = "transparent";
              e.target.style.color = "#333";
            }}
          >
            Home
          </a>
          <a 
            href="/chat" 
            style={{ 
              textDecoration: "none", 
              color: "#333", 
              padding: "8px 16px", 
              borderRadius: "6px", 
              transition: "all 0.2s ease", 
              cursor: "pointer" 
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = "#007bff";
              e.target.style.color = "white";
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = "transparent";
              e.target.style.color = "#333";
            }}
          >
            Chat
          </a>
          <a 
            href="/job-portal" 
            style={{ 
              textDecoration: "none", 
              color: "#333", 
              padding: "8px 16px", 
              borderRadius: "6px", 
              transition: "all 0.2s ease", 
              cursor: "pointer" 
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = "#007bff";
              e.target.style.color = "white";
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = "transparent";
              e.target.style.color = "#333";
            }}
          >
            JobPortal
          </a>
          {user?.role !== 'recruiter' && (
            <>
              <a 
                href="/profile" 
                style={{ 
                  textDecoration: "none", 
                  color: "#333", 
                  padding: "8px 16px", 
                  borderRadius: "6px", 
                  transition: "all 0.2s ease", 
                  cursor: "pointer" 
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = "#007bff";
                  e.target.style.color = "white";
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = "transparent";
                  e.target.style.color = "#333";
                }}
              >
                Profile
              </a>
              <a 
                href="/task-history" 
                style={{ 
                  textDecoration: "none", 
                  color: "#333", 
                  padding: "8px 16px", 
                  borderRadius: "6px", 
                  transition: "all 0.2s ease", 
                  cursor: "pointer" 
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = "#007bff";
                  e.target.style.color = "white";
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = "transparent";
                  e.target.style.color = "#333";
                }}
              >
                TaskHistory
              </a>
              <a 
                href="/games" 
                style={{ 
                  textDecoration: "none", 
                  color: "#333", 
                  padding: "8px 16px", 
                  borderRadius: "6px", 
                  transition: "all 0.2s ease", 
                  cursor: "pointer" 
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = "#007bff";
                  e.target.style.color = "white";
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = "transparent";
                  e.target.style.color = "#333";
                }}
              >
                Games
              </a>
            </>
          )}
          <button 
            onClick={handleLogout}
            style={{ 
              background: "none", 
              border: "none", 
              color: "#dc3545", 
              cursor: "pointer",
              fontSize: "14px",
              padding: "8px 16px",
              borderRadius: "6px",
              transition: "all 0.2s ease"
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = "#dc3545";
              e.target.style.color = "white";
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = "transparent";
              e.target.style.color = "#dc3545";
            }}
          >
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div style={styles.container}>
        {/* Left Section - Task History */}
        <div style={styles.leftSection}>
          <h1 style={styles.sectionTitle}>Task History</h1>

          {/* Interested Tasks */}
          <div style={styles.taskSection}>
            <h2 style={styles.sectionHeader}>Interested</h2>
            {tasks.filter(task => task.status === 'interested').length === 0 ? (
              <div style={styles.emptyState}>
                <div style={styles.emptyIcon}>🎯</div>
                <div>No interested tasks yet</div>
              </div>
            ) : (
              tasks.filter(task => task.status === 'interested').map((task) => (
                <div 
                  key={task._id} 
                  style={styles.taskCard}
                  onMouseEnter={(e) => {
                    e.target.style.boxShadow = "0 4px 15px rgba(0,0,0,0.1)";
                    e.target.style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.boxShadow = "0 2px 15px rgba(0,0,0,0.1)";
                    e.target.style.transform = "translateY(0)";
                  }}
                >
                                                        <div style={styles.taskTitle}>
                     {task.jobTitle || 'Task Title'}
                   </div>
                   
                   <div style={styles.buttonGroup}>
                    <button
                      style={styles.button}
                      onMouseEnter={(e) => e.target.style.backgroundColor = styles.successButtonHover.backgroundColor}
                      onMouseLeave={(e) => e.target.style.backgroundColor = styles.successButton.backgroundColor}
                      onClick={() => updateTaskStatus(task._id, 'ongoing')}
                    >
                      🚀 Start Task
                    </button>
                    <button
                      style={{ ...styles.button, ...styles.dangerButton }}
                      onMouseEnter={(e) => e.target.style.backgroundColor = styles.dangerButtonHover.backgroundColor}
                      onMouseLeave={(e) => e.target.style.backgroundColor = styles.dangerButton.backgroundColor}
                      onClick={() => deleteTask(task._id)}
                    >
                      ❌ Remove
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Ongoing Tasks */}
          <div style={styles.taskSection}>
            <h2 style={styles.sectionHeader}>On Going</h2>
            {tasks.filter(task => task.status === 'ongoing').length === 0 ? (
              <div style={styles.emptyState}>
                <div style={styles.emptyIcon}>⚡</div>
                <div>No ongoing tasks</div>
              </div>
            ) : (
              tasks.filter(task => task.status === 'ongoing').map((task) => (
                <div 
                  key={task._id} 
                  style={styles.taskCard}
                  onMouseEnter={(e) => {
                    e.target.style.boxShadow = "0 4px 15px rgba(0,0,0,0.1)";
                    e.target.style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.boxShadow = "0 2px 15px rgba(0,0,0,0.1)";
                    e.target.style.transform = "translateY(0)";
                  }}
                >
                                                        <div style={styles.taskTitle}>
                     {task.jobTitle || 'Task Title'}
                   </div>
                    
                   {/* Progress Bar */}
                  <div style={styles.progressContainer}>
                    <div style={styles.progressLabel}>
                      <span style={styles.progressText}>Progress</span>
                      <span style={styles.progressPercentage}>
                        {task.progress || 0}%
                      </span>
                    </div>
                    <div style={styles.progressBar}>
                      <div 
                        style={{
                          ...styles.progressFill,
                          width: `${task.progress || 0}%`
                        }}
                      />
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={task.progress || 0}
                      onChange={(e) => updateProgress(task._id, parseInt(e.target.value))}
                      style={styles.progressInput}
                    />
                  </div>

                  <div style={styles.buttonGroup}>
                    <button
                      style={{ ...styles.button, ...styles.successButton }}
                      onMouseEnter={(e) => e.target.style.backgroundColor = styles.successButtonHover.backgroundColor}
                      onMouseLeave={(e) => e.target.style.backgroundColor = styles.successButton.backgroundColor}
                      onClick={() => updateTaskStatus(task._id, 'completed')}
                    >
                      ✅ Mark Complete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Completed Tasks */}
          <div style={styles.taskSection}>
            <h2 style={styles.sectionHeader}>Completed</h2>
            {tasks.filter(task => task.status === 'completed').length === 0 ? (
              <div style={styles.emptyState}>
                <div style={styles.emptyIcon}>🏆</div>
                <div>No completed tasks yet</div>
              </div>
            ) : (
              tasks.filter(task => task.status === 'completed').map((task) => (
                <div 
                  key={task._id} 
                  style={styles.taskCard}
                  onMouseEnter={(e) => {
                    e.target.style.boxShadow = "0 4px 15px rgba(0,0,0,0.1)";
                    e.target.style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.boxShadow = "0 2px 15px rgba(0,0,0,0.1)";
                    e.target.style.transform = "translateY(0)";
                  }}
                >
                                     <div style={styles.taskTitle}>
                     {task.jobTitle || 'Task Title'}
                   </div>
                   <div style={styles.progressContainer}>
                    <div style={styles.progressLabel}>
                      <span style={styles.progressText}>Final Progress</span>
                      <span style={styles.progressPercentage}>100%</span>
                    </div>
                    <div style={styles.progressBar}>
                      <div style={{ ...styles.progressFill, width: "100%" }} />
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right Section - Calendar */}
        <div style={styles.rightSection}>
          <h2 style={styles.sectionTitle}>Activity Calendar</h2>
          
          <div style={styles.calendarHeader}>
            <button
              style={styles.calendarNav}
              onMouseEnter={(e) => e.target.style.backgroundColor = styles.calendarNavHover.backgroundColor}
              onMouseLeave={(e) => e.target.style.backgroundColor = "transparent"}
              onClick={() => navigateMonth('prev')}
            >
              ←
            </button>
            <div style={styles.calendarTitle}>{getMonthName(currentMonth)}</div>
            <button
              style={styles.calendarNav}
              onMouseEnter={(e) => e.target.style.backgroundColor = styles.calendarNavHover.backgroundColor}
              onMouseLeave={(e) => e.target.style.backgroundColor = "transparent"}
              onClick={() => navigateMonth('next')}
            >
              →
            </button>
          </div>

          <div style={styles.calendarGrid}>
            {/* Day Headers */}
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <div key={day} style={styles.calendarDayHeader}>
                {day}
              </div>
            ))}
            
            {/* Calendar Days */}
            {getDaysInMonth().map((dayData, index) => {
              if (!dayData) {
                return <div key={`empty-${index}`} style={{ ...styles.calendarDay, ...styles.calendarDayEmpty }} />;
              }

              const isToday = dayData.date.toDateString() === new Date().toDateString();
              const dayStyle = isToday 
                ? { ...styles.calendarDay, ...styles.calendarDayToday }
                : dayData.isLoginDay 
                  ? { ...styles.calendarDay, ...styles.calendarDayLogin }
                  : { ...styles.calendarDay, ...styles.calendarDayNormal };

              return (
                <div key={dayData.day} style={dayStyle}>
                  {dayData.day}
                </div>
              );
            })}
          </div>

          <div style={{ marginTop: "20px", fontSize: "12px", color: "#666" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
              <div style={{ width: "12px", height: "12px", backgroundColor: "#7DCEA0", borderRadius: "2px", border: "1px solid #5D9C7F" }}></div>
              <span>Logged in</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
              <div style={{ width: "12px", height: "12px", backgroundColor: "#34495e", borderRadius: "2px", border: "1px solid #2c3e50" }}></div>
              <span>No activity</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <div style={{ width: "12px", height: "12px", backgroundColor: "#007bff", borderRadius: "2px", border: "2px solid #0056b3" }}></div>
              <span>Today</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskHistory;