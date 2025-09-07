import React, { useState, useEffect, useRef } from "react";
import io from "socket.io-client";

const ChatHome = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  const [socket, setSocket] = useState(null);
  const [conversations, setConversations] = useState([]);
  const [users, setUsers] = useState([]);
  const [selectedChat, setSelectedChat] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [typingUsers, setTypingUsers] = useState([]);
  const [showNewChat, setShowNewChat] = useState(false);
  const messagesEndRef = useRef(null);
  const typingTimeoutRef = useRef(null);

  const handleLogout = () => {
    localStorage.removeItem('user');
    window.location.href = "/login";
  };

  // Initialize socket connection
  useEffect(() => {
    const newSocket = io("http://localhost:5000");
    setSocket(newSocket);

    return () => newSocket.close();
  }, []);

  // Socket event listeners
  useEffect(() => {
    if (!socket) return;

    socket.on("receive_message", (data) => {
      if (selectedChat && data.roomId === selectedChat._id) {
        setMessages(prev => [...prev, data]);
      }
      // Update conversation list
      fetchConversations();
    });

    socket.on("user_typing", (data) => {
      if (selectedChat && data.roomId === selectedChat._id) {
        setTypingUsers(prev => [...prev.filter(u => u !== data.userId), data.userId]);
      }
    });

    socket.on("user_stop_typing", (data) => {
      if (selectedChat && data.roomId === selectedChat._id) {
        setTypingUsers(prev => prev.filter(u => u !== data.userId));
      }
    });

    return () => {
      socket.off("receive_message");
      socket.off("user_typing");
      socket.off("user_stop_typing");
    };
  }, [socket, selectedChat]);

  // Fetch conversations
  const fetchConversations = async () => {
    try {
      const response = await fetch("/api/chat/conversations", {
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include"
      });
      if (response.ok) {
        const data = await response.json();
        setConversations(data);
      }
    } catch (error) {
      console.error("Error fetching conversations:", error);
    }
  };

  // Fetch users for new chat
  const fetchUsers = async () => {
    try {
      const response = await fetch("/api/chat/users", {
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include"
      });
      if (response.ok) {
        const data = await response.json();
        setUsers(data);
      }
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  useEffect(() => {
    fetchConversations();
    fetchUsers();
  }, []);

  // Auto scroll to bottom of messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Select a chat
  const selectChat = async (chat) => {
    setSelectedChat(chat);
    setMessages(chat.messages || []);
    
    if (socket) {
      socket.emit("join_room", chat._id);
    }
  };

  // Start new chat
  const startNewChat = async (userId) => {
    try {
      const response = await fetch("/api/chat/conversation", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ participantId: userId })
      });
      
      if (response.ok) {
        const chat = await response.json();
        setSelectedChat(chat);
        setMessages(chat.messages || []);
        setShowNewChat(false);
        
        if (socket) {
          socket.emit("join_room", chat._id);
        }
        
        fetchConversations();
      }
    } catch (error) {
      console.error("Error starting new chat:", error);
    }
  };

  // Send message
  const sendMessage = async () => {
    if (!newMessage.trim() || !selectedChat) return;

    const messageData = {
      roomId: selectedChat._id,
      sender: user._id,
      senderName: user.fullName,
      content: newMessage,
      timestamp: new Date()
    };

    // Emit to socket
    socket.emit("send_message", messageData);

    // Save to database
    try {
      const response = await fetch("/api/chat/message", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          chatId: selectedChat._id,
          content: newMessage
        })
      });

      if (response.ok) {
        const updatedChat = await response.json();
        setMessages(updatedChat.messages);
        setSelectedChat(updatedChat);
        fetchConversations();
      }
    } catch (error) {
      console.error("Error sending message:", error);
    }

    setNewMessage("");
    setIsTyping(false);
    socket.emit("stop_typing", { roomId: selectedChat._id, userId: user._id });
  };

  // Handle typing
  const handleTyping = () => {
    if (!isTyping) {
      setIsTyping(true);
      socket.emit("typing", { roomId: selectedChat._id, userId: user._id });
    }

    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    typingTimeoutRef.current = setTimeout(() => {
      setIsTyping(false);
      socket.emit("stop_typing", { roomId: selectedChat._id, userId: user._id });
    }, 1000);
  };

  // Get other participant name
  const getOtherParticipant = (chat) => {
    return chat.participants.find(p => p._id !== user._id)?.fullName || "Unknown User";
  };

  // Get other participant profile pic
  const getOtherParticipantPic = (chat) => {
    return chat.participants.find(p => p._id !== user._id)?.profilePic || "👤";
  };

  const styles = {
    container: {
      display: "flex",
      height: "calc(100vh - 80px)",
      backgroundColor: "#f5f5f5"
    },
    sidebar: {
      width: "300px",
      backgroundColor: "white",
      borderRight: "1px solid #ddd",
      display: "flex",
      flexDirection: "column"
    },
    sidebarHeader: {
      padding: "20px",
      borderBottom: "1px solid #ddd",
      backgroundColor: "#f8f9fa"
    },
    newChatButton: {
      width: "100%",
      padding: "10px",
      backgroundColor: "#007bff",
      color: "white",
      border: "none",
      borderRadius: "5px",
      cursor: "pointer",
      fontSize: "14px"
    },
    conversationList: {
      flex: 1,
      overflowY: "auto"
    },
    conversationItem: {
      padding: "15px 20px",
      borderBottom: "1px solid #eee",
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      gap: "10px"
    },
    conversationItemHover: {
      backgroundColor: "#f8f9fa"
    },
    conversationItemActive: {
      backgroundColor: "#e3f2fd"
    },
    avatar: {
      width: "40px",
      height: "40px",
      borderRadius: "50%",
      backgroundColor: "#007bff",
      color: "white",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "16px"
    },
    conversationInfo: {
      flex: 1
    },
    conversationName: {
      fontWeight: "bold",
      fontSize: "14px",
      marginBottom: "2px"
    },
    lastMessage: {
      fontSize: "12px",
      color: "#666",
      whiteSpace: "nowrap",
      overflow: "hidden",
      textOverflow: "ellipsis"
    },
    chatArea: {
      flex: 1,
      display: "flex",
      flexDirection: "column",
      backgroundColor: "white"
    },
    chatHeader: {
      padding: "20px",
      borderBottom: "1px solid #ddd",
      backgroundColor: "#f8f9fa",
      display: "flex",
      alignItems: "center",
      gap: "10px"
    },
    chatHeaderAvatar: {
      width: "40px",
      height: "40px",
      borderRadius: "50%",
      backgroundColor: "#007bff",
      color: "white",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "16px"
    },
    chatHeaderInfo: {
      flex: 1
    },
    chatHeaderName: {
      fontWeight: "bold",
      fontSize: "16px"
    },
    chatHeaderStatus: {
      fontSize: "12px",
      color: "#666"
    },
    messagesContainer: {
      flex: 1,
      overflowY: "auto",
      padding: "20px",
      backgroundColor: "#f8f9fa"
    },
    message: {
      marginBottom: "15px",
      display: "flex",
      flexDirection: "column"
    },
    messageOwn: {
      alignItems: "flex-end"
    },
    messageOther: {
      alignItems: "flex-start"
    },
    messageBubble: {
      maxWidth: "70%",
      padding: "10px 15px",
      borderRadius: "15px",
      fontSize: "14px",
      wordWrap: "break-word"
    },
    messageBubbleOwn: {
      backgroundColor: "#e6f3ff",
      color: "#0b3e6f",
      border: "1px solid #b3d9ff"
    },
    messageBubbleOther: {
      backgroundColor: "white",
      color: "#333",
      border: "1px solid #ddd"
    },
    messageTime: {
      fontSize: "11px",
      color: "#666",
      marginTop: "5px"
    },
    messageTimeOwn: {
      textAlign: "right"
    },
    messageTimeOther: {
      textAlign: "left"
    },
    typingIndicator: {
      padding: "10px 15px",
      fontSize: "12px",
      color: "#666",
      fontStyle: "italic"
    },
    inputContainer: {
      padding: "20px",
      borderTop: "1px solid #ddd",
      backgroundColor: "white",
      display: "flex",
      gap: "10px"
    },
    messageInput: {
      flex: 1,
      padding: "12px",
      border: "1px solid #ddd",
      borderRadius: "20px",
      outline: "none",
      fontSize: "14px"
    },
    sendButton: {
      padding: "12px 20px",
      backgroundColor: "#007bff",
      color: "white",
      border: "none",
      borderRadius: "20px",
      cursor: "pointer",
      fontSize: "14px"
    },
    sendButtonDisabled: {
      backgroundColor: "#ccc",
      cursor: "not-allowed"
    },
    emptyState: {
      flex: 1,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "#666",
      fontSize: "16px"
    },
    newChatModal: {
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: "rgba(0,0,0,0.5)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 1000
    },
    newChatContent: {
      backgroundColor: "white",
      padding: "20px",
      borderRadius: "10px",
      width: "400px",
      maxHeight: "500px",
      overflowY: "auto"
    },
    userItem: {
      padding: "10px",
      borderBottom: "1px solid #eee",
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      gap: "10px"
    },
    userItemHover: {
      backgroundColor: "#f8f9fa"
    },
    closeButton: {
      position: "absolute",
      top: "10px",
      right: "10px",
      background: "none",
      border: "none",
      fontSize: "20px",
      cursor: "pointer",
      color: "#666"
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

      {/* Chat Interface */}
      <div style={styles.container}>
        {/* Sidebar */}
        <div style={styles.sidebar}>
          <div style={styles.sidebarHeader}>
            <button 
              style={styles.newChatButton}
              onClick={() => setShowNewChat(true)}
            >
              + New Chat
            </button>
          </div>
          
          <div style={styles.conversationList}>
            {conversations.map((chat) => (
              <div
                key={chat._id}
                style={{
                  ...styles.conversationItem,
                  ...(selectedChat?._id === chat._id ? styles.conversationItemActive : {})
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = styles.conversationItemHover.backgroundColor;
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = selectedChat?._id === chat._id 
                    ? styles.conversationItemActive.backgroundColor 
                    : "transparent";
                }}
                onClick={() => selectChat(chat)}
              >
                <div style={styles.avatar}>
                  {getOtherParticipantPic(chat)}
                </div>
                <div style={styles.conversationInfo}>
                  <div style={styles.conversationName}>
                    {getOtherParticipant(chat)}
                  </div>
                  <div style={styles.lastMessage}>
                    {chat.lastMessage || "No messages yet"}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div style={styles.chatArea}>
          {selectedChat ? (
            <>
              {/* Chat Header */}
              <div style={styles.chatHeader}>
                <div style={styles.chatHeaderAvatar}>
                  {getOtherParticipantPic(selectedChat)}
                </div>
                <div style={styles.chatHeaderInfo}>
                  <div style={styles.chatHeaderName}>
                    {getOtherParticipant(selectedChat)}
                  </div>
                  <div style={styles.chatHeaderStatus}>
                    {typingUsers.length > 0 ? "typing..." : "online"}
                  </div>
                </div>
              </div>

              {/* Messages */}
              <div style={styles.messagesContainer}>
                {messages.map((message, index) => {
                  const senderId = typeof message.sender === 'object' ? message.sender?._id : message.sender;
                  const isOwn = senderId === user._id;
                  return (
                    <div
                      key={index}
                      style={{
                        ...styles.message,
                        ...(isOwn ? styles.messageOwn : styles.messageOther)
                      }}
                    >
                      <div
                        style={{
                          ...styles.messageBubble,
                          ...(isOwn ? styles.messageBubbleOwn : styles.messageBubbleOther)
                        }}
                      >
                        {message.content}
                      </div>
                      <div
                        style={{
                          ...styles.messageTime,
                          ...(isOwn ? styles.messageTimeOwn : styles.messageTimeOther)
                        }}
                      >
                        {new Date(message.timestamp).toLocaleTimeString([], { 
                          hour: '2-digit', 
                          minute: '2-digit' 
                        })}
                      </div>
                    </div>
                  );
                })}
                
                {typingUsers.length > 0 && (
                  <div style={styles.typingIndicator}>
                    Someone is typing...
                  </div>
                )}
                
                <div ref={messagesEndRef} />
              </div>

              {/* Message Input */}
              <div style={styles.inputContainer}>
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => {
                    setNewMessage(e.target.value);
                    handleTyping();
                  }}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      sendMessage();
                    }
                  }}
                  placeholder="Type a message..."
                  style={styles.messageInput}
                />
                <button
                  onClick={sendMessage}
                  disabled={!newMessage.trim()}
                  style={{
                    ...styles.sendButton,
                    ...(!newMessage.trim() ? styles.sendButtonDisabled : {})
                  }}
                >
                  Send
                </button>
              </div>
            </>
          ) : (
            <div style={styles.emptyState}>
              Select a conversation to start chatting
            </div>
          )}
        </div>
      </div>

      {/* New Chat Modal */}
      {showNewChat && (
        <div style={styles.newChatModal}>
          <div style={styles.newChatContent}>
            <button 
              style={styles.closeButton}
              onClick={() => setShowNewChat(false)}
            >
              ×
            </button>
            <h3 style={{ marginBottom: "20px" }}>Start New Chat</h3>
            {users.map((userItem) => (
              <div
                key={userItem._id}
                style={styles.userItem}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = styles.userItemHover.backgroundColor;
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = "transparent";
                }}
                onClick={() => startNewChat(userItem._id)}
              >
                <div style={styles.avatar}>
                  {userItem.profilePic || "👤"}
                </div>
                <div>
                  <div style={{ fontWeight: "bold" }}>{userItem.fullName}</div>
                  <div style={{ fontSize: "12px", color: "#666" }}>{userItem.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatHome;
