import React, { useEffect, useState } from "react";

const JobPortal = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  const [jobs, setJobs] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [existingTaskJobIds, setExistingTaskJobIds] = useState(new Set());

  const canPost = user?.role === 'recruiter';

  const fetchJobs = async () => {
    try {
      const res = await fetch('/api/jobs', { credentials: 'include' });
      if (res.ok) {
        const data = await res.json();
        setJobs(data);
      }
    } catch (e) {
      console.error('Failed to load jobs', e);
    }
  };

  useEffect(() => {
    fetchJobs();
    // For freelancers, load tasks to know which jobs are already interested/ongoing/completed
    const loadTasks = async () => {
      if (user?.role !== 'freelancer') return;
      try {
        const res = await fetch('/api/tasks', { credentials: 'include' });
        if (res.ok) {
          const data = await res.json();
          const ids = new Set(data.map(t => String(t.jobId)));
          setExistingTaskJobIds(ids);
        }
      } catch (e) {
        console.error('Failed to load tasks', e);
      }
    };
    loadTasks();
  }, []);

  const submitJob = async () => {
    if (!title.trim() || !description.trim()) return;
    setSubmitting(true);
    try {
      const res = await fetch('/api/jobs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ title, description })
      });
      if (res.ok) {
        setTitle('');
        setDescription('');
        await fetchJobs();
      }
    } catch (e) {
      console.error('Failed to post job', e);
    } finally {
      setSubmitting(false);
    }
  };

  const deleteJob = async (jobId) => {
    try {
      const res = await fetch(`/api/jobs/${jobId}`, { method: 'DELETE', credentials: 'include' });
      if (res.ok) {
        setJobs((prev) => prev.filter((j) => j._id !== jobId));
      }
    } catch (e) {
      console.error('Failed to delete job', e);
    }
  };

  const showInterest = async (job) => {
    try {
      const message = `${user.fullName} has shown interest to do the ${job.title} job`;
      // 1) Get or create conversation with recruiter
      const convoRes = await fetch('/api/chat/conversation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ participantId: job.recruiter })
      });
      if (!convoRes.ok) throw new Error('Failed to open conversation');
      const conversation = await convoRes.json();

      // 2) Send message into that conversation
      const msgRes = await fetch('/api/chat/message', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ chatId: conversation._id, content: message })
      });
      if (!msgRes.ok) throw new Error('Failed to send message');

      // 3) Create or fetch Interested task (one-time per job)
      const taskRes = await fetch('/api/tasks/interested', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ jobId: job._id })
      });
      if (taskRes.ok) {
        setExistingTaskJobIds(prev => new Set(prev).add(String(job._id)));
      }

      alert('Your interest has been sent to the recruiter.');
    } catch (e) {
      console.error('Failed to send interest', e);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    window.location.href = "/login";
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

      {/* Main Content under navbar */}
      <div style={{ maxWidth: 900, margin: "20px auto", padding: "0 20px" }}>
        {canPost && (
          <div style={{ marginBottom: 20 }}>
            <button 
              onClick={() => {
                const container = document.getElementById('job-form');
                if (container) container.style.display = container.style.display === 'none' ? 'block' : 'none';
              }}
              style={{ backgroundColor: '#28a745', color: 'white', border: 'none', padding: '8px 14px', borderRadius: 6, cursor: 'pointer' }}
            >
              + Add Job
            </button>
            <div id="job-form" style={{ display: 'none', marginTop: 12 }}>
              <input 
                placeholder="Job title" 
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                style={{ width: '100%', padding: 8, border: '1px solid #ddd', borderRadius: 6, marginBottom: 8 }}
              />
              <textarea 
                placeholder="Job description" 
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                style={{ width: '100%', padding: 8, border: '1px solid #ddd', borderRadius: 6, minHeight: 80 }}
              />
              <div style={{ marginTop: 8 }}>
                <button 
                  disabled={submitting}
                  onClick={submitJob}
                  style={{ backgroundColor: '#007bff', color: 'white', border: 'none', padding: '8px 14px', borderRadius: 6, cursor: 'pointer' }}
                >
                  {submitting ? 'Posting...' : 'Post Job'}
                </button>
              </div>
            </div>
          </div>
        )}

        {jobs.length === 0 ? (
          <div style={{ color: '#666' }}>No jobs posted yet.</div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {jobs.map((job) => (
              <div key={job._id} style={{ background: 'white', borderRadius: 8, padding: 16, boxShadow: '0 2px 10px rgba(0,0,0,0.06)' }}>
                <div style={{ fontWeight: 'bold', color: '#333' }}>{job.recruiterName}</div>
                <div style={{ fontSize: 18, marginTop: 4, color: '#111' }}>{job.title}</div>
                <div style={{ marginTop: 6, color: '#444', whiteSpace: 'pre-wrap' }}>{job.description}</div>
                <div style={{ marginTop: 10, display: 'flex', gap: 10 }}>
                  {canPost && String(job.recruiter) === String(user?._id) ? (
                    <button onClick={() => deleteJob(job._id)} style={{ backgroundColor: '#dc3545', color: 'white', border: 'none', padding: '6px 12px', borderRadius: 6, cursor: 'pointer' }}>Delete</button>
                  ) : null}
                  {user?.role === 'freelancer' ? (
                    <button 
                      onClick={() => showInterest(job)} 
                      disabled={existingTaskJobIds.has(String(job._id))}
                      style={{ backgroundColor: existingTaskJobIds.has(String(job._id)) ? '#9ecbd3' : '#17a2b8', color: 'white', border: 'none', padding: '6px 12px', borderRadius: 6, cursor: existingTaskJobIds.has(String(job._id)) ? 'not-allowed' : 'pointer' }}
                    >
                      {existingTaskJobIds.has(String(job._id)) ? 'Interested' : 'Interested'}
                    </button>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        )}
        
      </div>
    </div>
  );
};

export default JobPortal;
