import React, { useState, useEffect } from "react";

const Profile = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  const [profileData, setProfileData] = useState({
    name: user?.fullName || "",
    bio: "",
    location: "",
    socialLinks: [],
    featuredLinks: [],
    education: [],
    skills: []
  });
  const [editingSection, setEditingSection] = useState(null);
  const [newSkill, setNewSkill] = useState("");

  const handleLogout = () => {
    localStorage.removeItem('user');
    window.location.href = "/login";
  };

  // Load profile data from API
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const params = new URLSearchParams(window.location.search);
        const viewUserId = params.get('userId');
        const endpoint = viewUserId ? `/api/profile/${viewUserId}` : "/api/profile";
        const response = await fetch(endpoint, {
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include"
        });
        
        if (response.ok) {
          const data = await response.json();
          setProfileData(prev => ({
            ...prev,
            name: data.name || user?.fullName || "",
            bio: data.bio || "",
            location: data.location || "",
            socialLinks: data.socialLinks || [],
            featuredLinks: data.featuredLinks || [],
            education: data.education || [],
            skills: data.skills || []
          }));
        }
      } catch (error) {
        console.error("Error fetching profile:", error);
      }
    };

    if (user) {
      fetchProfile();
    }
  }, [user, window.location.search]);

  const handleEdit = (section) => {
    console.log('Setting editing section to:', section);
    setEditingSection(section);
  };

  const handleSave = async (section, newData) => {
    try {
      const updatedData = {
        ...profileData,
        [section]: newData
      };

      const response = await fetch("/api/profile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(updatedData)
      });

      if (response.ok) {
        const data = await response.json();
        setProfileData(prev => ({
          ...prev,
          name: data.name || user?.fullName || "",
          bio: data.bio || "",
          location: data.location || "",
          socialLinks: data.socialLinks || [],
          featuredLinks: data.featuredLinks || [],
          education: data.education || [],
          skills: data.skills || []
        }));
        setEditingSection(null);
      }
    } catch (error) {
      console.error("Error saving profile:", error);
    }
  };

  const handleCancel = () => {
    console.log('Canceling edit, setting editing section to null');
    setEditingSection(null);
  };

  const addSkill = async () => {
    if (newSkill.trim() && !profileData.skills.includes(newSkill.trim())) {
      try {
        const updatedSkills = [...profileData.skills, newSkill.trim()];
        const updatedData = {
          ...profileData,
          skills: updatedSkills
        };

        const response = await fetch("/api/profile", {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify(updatedData)
        });

        if (response.ok) {
          const data = await response.json();
          setProfileData(prev => ({
            ...prev,
            skills: data.skills || []
          }));
          setNewSkill("");
        }
      } catch (error) {
        console.error("Error adding skill:", error);
      }
    }
  };

  const removeSkill = async (skillToRemove) => {
    try {
      const updatedSkills = profileData.skills.filter(skill => skill !== skillToRemove);
      const updatedData = {
        ...profileData,
        skills: updatedSkills
      };

      const response = await fetch("/api/profile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(updatedData)
      });

      if (response.ok) {
        const data = await response.json();
        setProfileData(prev => ({
          ...prev,
          skills: data.skills || []
        }));
      }
    } catch (error) {
      console.error("Error removing skill:", error);
    }
  };

  const addSocialLink = () => {
    const newLink = { id: Date.now(), platform: "", url: "" };
    setProfileData(prev => ({
      ...prev,
      socialLinks: [...prev.socialLinks, newLink]
    }));
    // Set editing mode for social links to show the new form
    setEditingSection('socialLinks');
  };

  const updateSocialLink = (id, field, value) => {
    setProfileData(prev => ({
      ...prev,
      socialLinks: prev.socialLinks.map(link => 
        link.id === id ? { ...link, [field]: value } : link
      )
    }));
  };

  const removeSocialLink = (id) => {
    setProfileData(prev => ({
      ...prev,
      socialLinks: prev.socialLinks.filter(link => link.id !== id)
    }));
  };

  const addFeaturedLink = () => {
    const newLink = { id: Date.now(), title: "", url: "" };
    setProfileData(prev => ({
      ...prev,
      featuredLinks: [...prev.featuredLinks, newLink]
    }));
    // Set editing mode for featured links to show the new form
    setEditingSection('featuredLinks');
  };

  const updateFeaturedLink = (id, field, value) => {
    setProfileData(prev => ({
      ...prev,
      featuredLinks: prev.featuredLinks.map(link => 
        link.id === id ? { ...link, [field]: value } : link
      )
    }));
  };

  const removeFeaturedLink = (id) => {
    setProfileData(prev => ({
      ...prev,
      featuredLinks: prev.featuredLinks.filter(link => link.id !== id)
    }));
  };

  const addEducation = () => {
    const newEducation = { id: Date.now(), degree: "", institution: "", year: "" };
    setProfileData(prev => ({
      ...prev,
      education: [...prev.education, newEducation]
    }));
    // Set editing mode for education to show the new form
    setEditingSection('education');
  };

  const updateEducation = (id, field, value) => {
    setProfileData(prev => ({
      ...prev,
      education: prev.education.map(edu => 
        edu.id === id ? { ...edu, [field]: value } : edu
      )
    }));
  };

  const removeEducation = (id) => {
    setProfileData(prev => ({
      ...prev,
      education: prev.education.filter(edu => edu.id !== id)
    }));
  };

  const styles = {
    container: {
      display: "flex",
      maxWidth: "1200px",
      margin: "20px auto",
      padding: "0 20px",
      gap: "30px"
    },
    leftSection: {
      flex: "0 0 60%",
      backgroundColor: "white",
      borderRadius: "10px",
      padding: "30px",
      boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
    },
    rightSection: {
      flex: "0 0 40%",
      backgroundColor: "white",
      borderRadius: "10px",
      padding: "30px",
      boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
      height: "auto",
      minHeight: "fit-content"
    },
    section: {
      marginBottom: "30px",
      paddingBottom: "20px",
      borderBottom: "1px solid #eee"
    },
    sectionHeader: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "15px"
    },
    sectionTitle: {
      fontSize: "18px",
      fontWeight: "bold",
      color: "#333"
    },
    editButton: {
      backgroundColor: "#4da6ff",
      color: "white",
      border: "none",
      padding: "5px 15px",
      borderRadius: "5px",
      cursor: "pointer",
      fontSize: "12px"
    },
    saveButton: {
      backgroundColor: "#28a745",
      color: "white",
      border: "none",
      padding: "5px 15px",
      borderRadius: "5px",
      cursor: "pointer",
      fontSize: "12px",
      marginRight: "10px"
    },
    cancelButton: {
      backgroundColor: "#6c757d",
      color: "white",
      border: "none",
      padding: "5px 15px",
      borderRadius: "5px",
      cursor: "pointer",
      fontSize: "12px"
    },
    input: {
      width: "100%",
      padding: "8px",
      border: "1px solid #ddd",
      borderRadius: "5px",
      marginBottom: "10px"
    },
    textarea: {
      width: "100%",
      padding: "8px",
      border: "1px solid #ddd",
      borderRadius: "5px",
      minHeight: "80px",
      resize: "vertical"
    },
    linkItem: {
      display: "flex",
      alignItems: "center",
      gap: "10px",
      marginBottom: "10px",
      padding: "10px",
      backgroundColor: "#f8f9fa",
      borderRadius: "5px"
    },
    educationItem: {
      marginBottom: "15px",
      padding: "15px",
      backgroundColor: "#f8f9fa",
      borderRadius: "5px"
    },
    skillItem: {
      display: "block",
      backgroundColor: "#e6f3ff",
      color: "#007bff",
      padding: "8px 15px",
      borderRadius: "8px",
      margin: "5px 0",
      fontSize: "14px",
      border: "1px solid #b3d9ff"
    },
    removeButton: {
      backgroundColor: "#dc3545",
      color: "white",
      border: "none",
      padding: "2px 6px",
      borderRadius: "3px",
      cursor: "pointer",
      fontSize: "10px",
      marginLeft: "5px"
    },
    addButton: {
      backgroundColor: "#28a745",
      color: "white",
      border: "none",
      padding: "8px 15px",
      borderRadius: "5px",
      cursor: "pointer",
      fontSize: "14px",
      marginBottom: "15px"
    },
    skillInput: {
      display: "flex",
      gap: "10px",
      marginBottom: "15px"
    },
    skillInputField: {
      flex: 1,
      padding: "8px",
      border: "1px solid #ddd",
      borderRadius: "5px"
    }
  };

  // Only show edit functionality for freelancers and when viewing own profile
  const isViewingOther = new URLSearchParams(window.location.search).get('userId');
  const canEdit = user?.role === 'freelancer' && !isViewingOther;

  console.log('Current editingSection:', editingSection);
  console.log('Current profileData:', profileData);
  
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

      {/* Profile Content */}
      <div style={styles.container}>
        {/* Left Section (60%) */}
        <div style={styles.leftSection}>
          {/* Name Section */}
          <div style={styles.section}>
            <div style={styles.sectionHeader}>
              <div style={styles.sectionTitle}>Name</div>
              {canEdit && (
                editingSection === 'name' ? (
                  <div>
                    <button 
                      style={styles.saveButton}
                      onClick={() => handleSave('name', profileData.name)}
                    >
                      Save
                    </button>
                    <button style={styles.cancelButton} onClick={handleCancel}>
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button 
                    style={styles.editButton}
                    onClick={() => handleEdit('name')}
                  >
                    Edit
                  </button>
                )
              )}
            </div>
            {editingSection === 'name' ? (
              <input
                type="text"
                value={profileData.name}
                onChange={(e) => setProfileData(prev => ({ ...prev, name: e.target.value }))}
                style={styles.input}
              />
            ) : (
              <div style={{ fontSize: "16px", color: "#333" }}>{profileData.name}</div>
            )}
          </div>

          {/* Bio Section */}
          <div style={styles.section}>
            <div style={styles.sectionHeader}>
              <div style={styles.sectionTitle}>Bio</div>
              {canEdit && (
                editingSection === 'bio' ? (
                  <div>
                    <button 
                      style={styles.saveButton}
                      onClick={() => handleSave('bio', profileData.bio)}
                    >
                      Save
                    </button>
                    <button style={styles.cancelButton} onClick={handleCancel}>
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button 
                    style={styles.editButton}
                    onClick={() => handleEdit('bio')}
                  >
                    Edit
                  </button>
                )
              )}
            </div>
            {editingSection === 'bio' ? (
              <textarea
                value={profileData.bio}
                onChange={(e) => setProfileData(prev => ({ ...prev, bio: e.target.value }))}
                style={styles.textarea}
                placeholder="Tell us about yourself..."
                autoFocus
              />
            ) : (
              <div style={{ color: "#666", lineHeight: "1.6" }}>{profileData.bio || "No bio added yet"}</div>
            )}
          </div>

          {/* Location Section */}
          <div style={styles.section}>
            <div style={styles.sectionHeader}>
              <div style={styles.sectionTitle}>Location</div>
              {canEdit && (
                editingSection === 'location' ? (
                  <div>
                    <button 
                      style={styles.saveButton}
                      onClick={() => handleSave('location', profileData.location)}
                    >
                      Save
                    </button>
                    <button style={styles.cancelButton} onClick={handleCancel}>
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button 
                    style={styles.editButton}
                    onClick={() => handleEdit('location')}
                  >
                    Edit
                  </button>
                )
              )}
            </div>
            {editingSection === 'location' ? (
              <input
                type="text"
                value={profileData.location}
                onChange={(e) => setProfileData(prev => ({ ...prev, location: e.target.value }))}
                style={styles.input}
                placeholder="Enter your location"
                autoFocus
              />
            ) : (
              <div style={{ color: "#666" }}>📍 {profileData.location || "No location added yet"}</div>
            )}
          </div>

          {/* Social Links Section */}
          <div style={styles.section}>
            <div style={styles.sectionHeader}>
              <div style={styles.sectionTitle}>Social Links</div>
              {canEdit && (
                editingSection === 'socialLinks' ? (
                  <div>
                    <button 
                      style={styles.saveButton}
                      onClick={() => handleSave('socialLinks', profileData.socialLinks)}
                    >
                      Save
                    </button>
                    <button style={styles.cancelButton} onClick={handleCancel}>
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button 
                    style={styles.editButton}
                    onClick={() => handleEdit('socialLinks')}
                  >
                    Edit
                  </button>
                )
              )}
            </div>
            {editingSection === 'socialLinks' ? (
              <div>
                {profileData.socialLinks.map((link) => (
                  <div key={link.id} style={styles.linkItem}>
                    <input
                      type="text"
                      value={link.platform}
                      onChange={(e) => updateSocialLink(link.id, 'platform', e.target.value)}
                      placeholder="Platform (e.g., LinkedIn)"
                      style={{ ...styles.input, marginBottom: "5px" }}
                    />
                    <input
                      type="url"
                      value={link.url}
                      onChange={(e) => updateSocialLink(link.id, 'url', e.target.value)}
                      placeholder="URL"
                      style={{ ...styles.input, marginBottom: "5px" }}
                    />
                    <button 
                      style={styles.removeButton}
                      onClick={() => removeSocialLink(link.id)}
                    >
                      Remove
                    </button>
                  </div>
                ))}
                <button style={styles.addButton} onClick={addSocialLink}>
                  + Add Social Link
                </button>
              </div>
            ) : (
              <div>
                {profileData.socialLinks.map((link) => (
                  <div key={link.id} style={{ marginBottom: "10px" }}>
                    <a 
                      href={link.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      style={{ color: "#007bff", textDecoration: "none" }}
                    >
                      {link.platform}
                    </a>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Featured Links Section */}
          <div style={styles.section}>
            <div style={styles.sectionHeader}>
              <div style={styles.sectionTitle}>Featured Links</div>
              {canEdit && (
                editingSection === 'featuredLinks' ? (
                  <div>
                    <button 
                      style={styles.saveButton}
                      onClick={() => handleSave('featuredLinks', profileData.featuredLinks)}
                    >
                      Save
                    </button>
                    <button style={styles.cancelButton} onClick={handleCancel}>
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button 
                    style={styles.editButton}
                    onClick={() => handleEdit('featuredLinks')}
                  >
                    Edit
                  </button>
                )
              )}
            </div>
            {editingSection === 'featuredLinks' ? (
              <div>
                {profileData.featuredLinks.map((link) => (
                  <div key={link.id} style={styles.linkItem}>
                    <input
                      type="text"
                      value={link.title}
                      onChange={(e) => updateFeaturedLink(link.id, 'title', e.target.value)}
                      placeholder="Link Title"
                      style={{ ...styles.input, marginBottom: "5px" }}
                    />
                    <input
                      type="url"
                      value={link.url}
                      onChange={(e) => updateFeaturedLink(link.id, 'url', e.target.value)}
                      placeholder="URL"
                      style={{ ...styles.input, marginBottom: "5px" }}
                    />
                    <button 
                      style={styles.removeButton}
                      onClick={() => removeFeaturedLink(link.id)}
                    >
                      Remove
                    </button>
                  </div>
                ))}
                <button style={styles.addButton} onClick={addFeaturedLink}>
                  + Add Featured Link
                </button>
              </div>
            ) : (
              <div>
                {profileData.featuredLinks.map((link) => (
                  <div key={link.id} style={{ marginBottom: "10px" }}>
                    <a 
                      href={link.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      style={{ color: "#007bff", textDecoration: "none" }}
                    >
                      {link.title}
                    </a>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Education Section */}
          <div style={styles.section}>
            <div style={styles.sectionHeader}>
              <div style={styles.sectionTitle}>Education</div>
              {canEdit && (
                editingSection === 'education' ? (
                  <div>
                    <button 
                      style={styles.saveButton}
                      onClick={() => handleSave('education', profileData.education)}
                    >
                      Save
                    </button>
                    <button style={styles.cancelButton} onClick={handleCancel}>
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button 
                    style={styles.editButton}
                    onClick={() => handleEdit('education')}
                  >
                    Edit
                  </button>
                )
              )}
            </div>
            {editingSection === 'education' ? (
              <div>
                {profileData.education.map((edu) => (
                  <div key={edu.id} style={styles.educationItem}>
                    <input
                      type="text"
                      value={edu.degree}
                      onChange={(e) => updateEducation(edu.id, 'degree', e.target.value)}
                      placeholder="Degree"
                      style={{ ...styles.input, marginBottom: "5px" }}
                    />
                    <input
                      type="text"
                      value={edu.institution}
                      onChange={(e) => updateEducation(edu.id, 'institution', e.target.value)}
                      placeholder="Institution"
                      style={{ ...styles.input, marginBottom: "5px" }}
                    />
                    <input
                      type="text"
                      value={edu.year}
                      onChange={(e) => updateEducation(edu.id, 'year', e.target.value)}
                      placeholder="Year"
                      style={{ ...styles.input, marginBottom: "5px" }}
                    />
                    <button 
                      style={styles.removeButton}
                      onClick={() => removeEducation(edu.id)}
                    >
                      Remove
                    </button>
                  </div>
                ))}
                <button style={styles.addButton} onClick={addEducation}>
                  + Add Education
                </button>
              </div>
            ) : (
              <div>
                {profileData.education.map((edu) => (
                  <div key={edu.id} style={{ marginBottom: "15px" }}>
                    <div style={{ fontWeight: "bold" }}>{edu.degree}</div>
                    <div style={{ color: "#666" }}>{edu.institution}</div>
                    <div style={{ color: "#999", fontSize: "14px" }}>{edu.year}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Section (40%) */}
        <div style={styles.rightSection}>
          <div style={styles.sectionTitle}>Skills</div>
          
          {/* Add Skills Button */}
          {canEdit && (
            <div style={styles.skillInput}>
              <input
                type="text"
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                placeholder="Add a skill..."
                style={styles.skillInputField}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    addSkill();
                  }
                }}
              />
              <button style={styles.addButton} onClick={addSkill}>
                Add
              </button>
            </div>
          )}

          {/* Skills List */}
          <div>
            {profileData.skills.map((skill, index) => (
              <span key={index} style={styles.skillItem}>
                {skill}
                {canEdit && (
                  <button 
                    style={styles.removeButton}
                    onClick={() => removeSkill(skill)}
                  >
                    ×
                  </button>
                )}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
