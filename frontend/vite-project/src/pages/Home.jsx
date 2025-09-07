import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('user');
    window.location.href = "/login";
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (searchQuery.trim() === "") {
      setSearchResults([]);
      return;
    }
    try {
      const response = await fetch(`/api/profile/search?query=${searchQuery}`, {
        headers: { "Content-Type": "application/json" },
        credentials: "include"
      });
      if (response.ok) {
        const data = await response.json();
        setSearchResults(data);
      } else {
        setSearchResults([]);
      }
    } catch (error) {
      console.error("Error searching profiles:", error);
      setSearchResults([]);
    }
  };

          const handleSelectFreelancer = (freelancerId) => {
            navigate(`/profile?userId=${freelancerId}`);
            setSearchQuery("");
            setSearchResults([]);
        };

                const handleKeyPress = (e) => {
            if (e.key === 'Enter' && searchResults.length > 0) {
                const firstResult = searchResults[0];
                const id = firstResult.userId?._id || firstResult.userId || firstResult._id;
                console.log('Enter pressed, navigating to profile with ID:', id);
                navigate(`/profile?userId=${id}`);
                setSearchQuery("");
                setSearchResults([]);
                setShowDropdown(false);
            }
        };

  const fetchSearch = async (q) => {
    if (!q.trim()) {
      setSearchResults([]);
      setShowDropdown(false);
      return;
    }
    try {
      console.log('Searching for:', q);
      const res = await fetch(`/api/profile/search?query=${encodeURIComponent(q)}`, { credentials: 'include' });
      if (res.ok) {
        const data = await res.json();
        console.log('Search results:', data);
        setSearchResults(data);
        setShowDropdown(true);
      } else {
        console.log('Search response not ok:', res.status);
      }
    } catch (e) {
      console.error('Search failed', e);
      setShowDropdown(false);
    }
  };

          const features = [
          {
            title: "Find Your Perfect Match",
            description: "Connect with skilled freelancers who match your project requirements perfectly. Our advanced search and filtering system ensures you find the right talent for your job.",
            image: "/feature1.jpeg",
            imagePlacement: "right"
          },
          {
            title: "Visualize Your Task",
            description: "Easily transform your tasks into clear, interactive visuals that help you track progress at a glance. Stay organized with timelines for better productivity.",
            image: "/feature2.jpg",
            imagePlacement: "left"
          },
          {
            title: "Real-time Communication",
            description: "Stay connected with built-in chat, and project management tools. Collaborate seamlessly with your team and clients.",
            image: "/feature3.jpg",
            imagePlacement: "right"
          },
          {
            title: "Portfolio Showcase",
            description: "Freelancers can showcase their best work, skills, and experience. Recruiters can easily evaluate candidates and make informed hiring decisions.",
            image: "/feature4.jpg",
            imagePlacement: "left"
          },
          {
            title: "Project Tracking",
            description: "Set project progress, set milestones, and track time with our comprehensive project management tools. Stay organized and deliver on time.",
            image: "/feature5.jpg",
            imagePlacement: "right"
          }
        ];

  const [visibleFeatures, setVisibleFeatures] = useState([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const featureIndex = parseInt(entry.target.dataset.index);
            setVisibleFeatures(prev => [...new Set([...prev, featureIndex])]);
          }
        });
      },
      { threshold: 0.3 }
    );

    const featureElements = document.querySelectorAll('.feature-item');
    featureElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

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

      {/* Search Bar under navbar */}
      <div style={{ backgroundColor: "#f8f9fa", borderBottom: "1px solid #dee2e6" }}>
        <div style={{ maxWidth: 900, margin: "0 auto", padding: "18px 20px" }}>
          <form onSubmit={handleSearch} style={{ position: 'relative', width: '100%', maxWidth: '500px' }}>
                         <input
               type="text"
               placeholder="Search..."
               value={searchQuery}
               onChange={(e) => {
                 setSearchQuery(e.target.value);
                 if (e.target.value.trim()) {
                   fetchSearch(e.target.value);
                 } else {
                   setSearchResults([]);
                   setShowDropdown(false);
                 }
               }}
               onKeyPress={handleKeyPress}
              style={{
                width: '100%',
                padding: '12px 16px',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                fontSize: '16px',
                outline: 'none',
                transition: 'border-color 0.2s ease'
              }}
              onFocus={(e) => e.target.style.borderColor = '#007bff'}
              onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
            />
            <button
              type="submit"
              style={{
                position: 'absolute',
                right: '8px',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: '8px'
              }}
            >
              🔍
            </button>
                         {showDropdown && (
               <div style={{ position: 'absolute', top: '48px', left: 0, right: 0, background: 'white', border: '1px solid #e5e7eb', borderRadius: 8, boxShadow: '0 6px 20px rgba(0,0,0,0.08)', zIndex: 10, maxHeight: 280, overflowY: 'auto' }}>
                 {searchResults.length === 0 ? (
                   <div style={{ padding: '10px 14px', color: '#94a3b8' }}>No results</div>
                 ) : searchResults.map((p) => (
                   <div key={p._id || p.userId} style={{ padding: '10px 14px', cursor: 'pointer' }}
                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f8fafc'}
                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                        onClick={() => { 
                          const id = p.userId?._id || p.userId || p._id; 
                          console.log('Navigating to profile with ID:', id);
                          navigate(`/profile?userId=${id}`);
                          setSearchQuery("");
                          setSearchResults([]);
                          setShowDropdown(false);
                        }}>
                     <div style={{ fontWeight: 600, color: '#0f172a' }}>{p.name || p.userId?.fullName || 'Freelancer'}</div>
                     <div style={{ fontSize: 12, color: '#64748b' }}>{(p.skills || []).join(', ')}</div>
                   </div>
                 ))}
               </div>
             )}
          </form>
        </div>
      </div>

      {/* Hero Section */}
      <div style={{ backgroundColor: '#f8fbff' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '36px 20px', display: 'flex', alignItems: 'center', gap: 30 }}>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
              <div style={{ width: 42, height: 42, borderRadius: 10, backgroundColor: '#007bff', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700 }}>DL</div>
              <div style={{ fontSize: 22, fontWeight: 700, color: '#0f172a' }}>DevLinked</div>
            </div>
            <h1 style={{ fontSize: 44, lineHeight: 1.2, margin: '10px 0 12px', color: '#0f172a' }}>Get Job Easily!</h1>
            <p style={{ color: '#475569', fontSize: 16, marginBottom: 18 }}>Connect with top talent and companies in a single platform. Showcase your work, start conversations instantly, and move from interest to offer faster than ever.</p>
          </div>
          <div style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
            <img src="/hero-handshake.jpeg" alt="Hiring handshake" style={{ maxWidth: '100%', height: 'auto', borderRadius: 12, boxShadow: '0 8px 20px rgba(0,0,0,0.08)' }} />
          </div>
        </div>
      </div>

      {/* Feature List */}
      <div style={styles.featuresSection}>
        <h2 style={styles.featuresTitle}>Why Choose DevLinked?</h2>
                    <div style={styles.featuresList}>
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="feature-item"
                  data-index={index}
                  style={{
                    ...styles.featureItem,
                    opacity: visibleFeatures.includes(index) ? 1 : 0,
                    transform: visibleFeatures.includes(index) ? 'translateY(0)' : 'translateY(30px)',
                    transition: 'opacity 0.6s ease, transform 0.6s ease'
                  }}
                >
                  <div style={{
                    ...styles.featureContent,
                    flexDirection: feature.imagePlacement === 'left' ? 'row-reverse' : 'row'
                  }}>
                    <div style={styles.featureText}>
                      <h3 style={styles.featureTitle}>{feature.title}</h3>
                      <p style={styles.featureDescription}>{feature.description}</p>
                    </div>
                    <div style={styles.featureImage}>
                      <img
                        src={feature.image}
                        alt={feature.title}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          borderRadius: '8px'
                        }}
                        onError={(e) => {
                          e.target.style.display = 'flex';
                          e.target.style.alignItems = 'center';
                          e.target.style.justifyContent = 'center';
                          e.target.style.fontSize = '24px';
                          e.target.style.color = '#9ca3af';
                          e.target.style.backgroundColor = '#f3f4f6';
                          e.target.src = '';
                          e.target.textContent = '🖼️';
                        }}
                      />
                    </div>
                  </div>
                </div>
              ))}
                        </div>
            
            <div style={styles.websiteDescription}>
              <div style={styles.descriptionContent}>
                <h2 style={styles.descriptionTitle}>About DevLinked</h2>
                <p style={styles.descriptionText}>
                  DevLinked is more than just a job platform - it's a community where talented developers, designers, and creative professionals connect with innovative companies and exciting projects. We believe in fostering meaningful relationships between freelancers and recruiters, ensuring quality work and fair compensation for everyone involved.
                </p>
                <p style={styles.descriptionText}>
                  Whether you're a skilled freelancer looking for your next challenge or a company seeking exceptional talent, DevLinked provides the tools, security, and support you need to succeed. Join thousands of professionals who have already found success through our platform.
                </p>
              </div>
            </div>
      </div>
    </div>
  );
};

const styles = {
  featuresSection: {
    maxWidth: 1100,
    margin: '24px auto 40px',
    padding: '0 20px',
    backgroundColor: '#f8f9fa',
    borderRadius: '12px',
    boxShadow: '0 2px 15px rgba(0,0,0,0.08)',
    overflow: 'hidden',
  },
  featuresTitle: {
    textAlign: 'center',
    color: '#0f172a',
    marginBottom: 24,
    paddingTop: '30px',
  },
  featuresList: {
    display: 'flex',
    flexDirection: 'column',
    gap: 30,
    padding: '0 20px 30px',
  },
  featureItem: {
    display: 'flex',
    background: 'white',
    borderRadius: '12px',
    boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
    overflow: 'hidden',
    transition: 'all 0.3s ease',
    minHeight: 200,
  },
  featureContent: {
    padding: '30px',
    display: 'flex',
    gap: 30,
    alignItems: 'center',
    width: '100%',
  },
  featureText: {
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
    flex: 1,
  },
  featureTitle: {
    fontSize: 24,
    fontWeight: 700,
    color: '#0f172a',
  },
  featureDescription: {
    fontSize: 16,
    color: '#475569',
    lineHeight: 1.6,
  },
  featureImage: {
    width: 200,
    height: 150,
    backgroundColor: '#f3f4f6',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '24px',
    color: '#9ca3af',
    borderRadius: '8px',
    flexShrink: 0,
  },
  websiteDescription: {
    padding: '30px 20px',
    backgroundColor: '#007bff',
    borderRadius: '12px',
    marginTop: '20px',
    boxShadow: '0 2px 15px rgba(0,0,0,0.08)',
  },
  descriptionContent: {
    maxWidth: 800,
    margin: '0 auto',
  },
  descriptionTitle: {
    textAlign: 'center',
    color: 'white',
    marginBottom: 15,
  },
  descriptionText: {
    fontSize: 16,
    color: 'white',
    lineHeight: 1.8,
    marginBottom: 15,
  },
};

export default Home;
