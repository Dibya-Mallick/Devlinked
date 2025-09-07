import React, { useState, useEffect } from "react";

const Games = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  const [activeGame, setActiveGame] = useState('menu'); // 'menu', 'number', 'rps'
  
  // Number Game States
  const [numberGuess, setNumberGuess] = useState('');
  const [targetNumber, setTargetNumber] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [numberGameMessage, setNumberGameMessage] = useState('');
  const [numberGameWon, setNumberGameWon] = useState(false);
  
  // Rock Paper Scissors States
  const [rpsChoice, setRpsChoice] = useState('');
  const [computerChoice, setComputerChoice] = useState('');
  const [rpsResult, setRpsResult] = useState('');
  const [rpsScore, setRpsScore] = useState({ player: 0, computer: 0 });
  
  const styles = {
    container: {
      minHeight: "100vh",
      backgroundColor: "#f5f5f5"
    },
    navbar: {
      backgroundColor: "#d3d3d3",
      padding: "15px 20px",
      borderBottom: "1px solid #c0c0c0",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center"
    },
    navbarLeft: {
      fontSize: "18px",
      fontWeight: "bold",
      color: "#333"
    },
    navbarRight: {
      display: "flex",
      gap: "20px"
    },
    navLink: {
      textDecoration: "none",
      color: "#333",
      padding: "8px 16px",
      borderRadius: "6px",
      transition: "all 0.2s ease",
      cursor: "pointer"
    },
    navLinkHover: {
      backgroundColor: "#007bff",
      color: "white"
    },
    logoutButton: {
      background: "none",
      border: "none",
      color: "#dc3545",
      cursor: "pointer",
      fontSize: "14px",
      padding: "8px 16px",
      borderRadius: "6px",
      transition: "all 0.2s ease"
    },
    logoutButtonHover: {
      backgroundColor: "#dc3545",
      color: "white"
    },
    mainContent: {
      maxWidth: "800px",
      margin: "40px auto",
      padding: "0 20px"
    },
    gameMenu: {
      textAlign: "center"
    },
    gameMenuTitle: {
      fontSize: "36px",
      color: "#333",
      marginBottom: "40px",
      textShadow: "2px 2px 4px rgba(0,0,0,0.1)"
    },
    gameButton: {
      backgroundColor: "#28a745",
      color: "white",
      border: "none",
      padding: "20px 40px",
      fontSize: "18px",
      borderRadius: "10px",
      margin: "10px",
      cursor: "pointer",
      transition: "all 0.3s ease",
      boxShadow: "0 4px 8px rgba(0,0,0,0.2)"
    },
    gameButtonHover: {
      backgroundColor: "#218838",
      transform: "translateY(-2px)",
      boxShadow: "0 6px 12px rgba(0,0,0,0.3)"
    },
    backButton: {
      backgroundColor: "#6c757d",
      color: "white",
      border: "none",
      padding: "10px 20px",
      fontSize: "16px",
      borderRadius: "6px",
      cursor: "pointer",
      marginBottom: "20px",
      transition: "all 0.2s ease"
    },
    backButtonHover: {
      backgroundColor: "#5a6268"
    },
    gameContainer: {
      backgroundColor: "white",
      padding: "30px",
      borderRadius: "15px",
      boxShadow: "0 8px 16px rgba(0,0,0,0.1)",
      textAlign: "center"
    },
    gameTitle: {
      fontSize: "28px",
      color: "#333",
      marginBottom: "30px"
    },
    input: {
      padding: "12px 16px",
      fontSize: "18px",
      border: "2px solid #ddd",
      borderRadius: "8px",
      margin: "10px",
      outline: "none",
      transition: "border-color 0.3s ease"
    },
    inputFocus: {
      borderColor: "#007bff"
    },
    submitButton: {
      backgroundColor: "#007bff",
      color: "white",
      border: "none",
      padding: "12px 24px",
      fontSize: "16px",
      borderRadius: "8px",
      cursor: "pointer",
      margin: "10px",
      transition: "all 0.2s ease"
    },
    submitButtonHover: {
      backgroundColor: "#0056b3"
    },
    message: {
      fontSize: "18px",
      margin: "20px 0",
      padding: "15px",
      borderRadius: "8px"
    },
    successMessage: {
      backgroundColor: "#d4edda",
      color: "#155724",
      border: "1px solid #c3e6cb"
    },
    errorMessage: {
      backgroundColor: "#f8d7da",
      color: "#721c24",
      border: "1px solid #f5c6cb"
    },
    infoMessage: {
      backgroundColor: "#d1ecf1",
      color: "#0c5460",
      border: "1px solid #bee5eb"
    },

    scoreDisplay: {
      display: "flex",
      justifyContent: "space-around",
      margin: "20px 0",
      padding: "20px",
      backgroundColor: "#f8f9fa",
      borderRadius: "10px"
    },
    scoreItem: {
      textAlign: "center"
    },
    scoreLabel: {
      display: "block",
      fontSize: "16px",
      fontWeight: "600",
      color: "#555",
      marginBottom: "5px"
    },
    scoreValue: {
      fontSize: "24px",
      fontWeight: "bold",
      color: "#007bff"
    },
    rpsChoices: {
      display: "flex",
      justifyContent: "center",
      gap: "20px",
      margin: "30px 0"
    },
    rpsButton: {
      backgroundColor: "#17a2b8",
      color: "white",
      border: "none",
      padding: "20px 30px",
      fontSize: "18px",
      borderRadius: "10px",
      cursor: "pointer",
      transition: "all 0.3s ease",
      boxShadow: "0 4px 8px rgba(0,0,0,0.2)"
    },
    gameResult: {
      margin: "30px 0"
    },
    choiceDisplay: {
      display: "flex",
      justifyContent: "space-around",
      margin: "20px 0"
    },
    choiceItem: {
      textAlign: "center"
    },
    choiceLabel: {
      display: "block",
      fontSize: "14px",
      color: "#666",
      marginBottom: "10px"
    },
    choiceEmoji: {
      fontSize: "48px"
    },
    resetButton: {
      backgroundColor: "#6c757d",
      color: "white",
      border: "none",
      padding: "12px 24px",
      fontSize: "16px",
      borderRadius: "8px",
      cursor: "pointer",
      marginTop: "20px",
      transition: "all 0.2s ease"
    }
  };

  // Initialize number game
  useEffect(() => {
    if (activeGame === 'number') {
      setTargetNumber(Math.floor(Math.random() * 100) + 1);
      setAttempts(0);
      setNumberGameWon(false);
      setNumberGameMessage('Guess a number between 1 and 100!');
    }
  }, [activeGame]);

  // Initialize Rock Paper Scissors
  useEffect(() => {
    if (activeGame === 'rps') {
      setRpsChoice('');
      setComputerChoice('');
      setRpsResult('');
    }
  }, [activeGame]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    window.location.href = "/login";
  };

  const handleNumberGame = (e) => {
    e.preventDefault();
    const guess = parseInt(numberGuess);
    
    if (isNaN(guess) || guess < 1 || guess > 100) {
      setNumberGameMessage('Please enter a valid number between 1 and 100!');
      return;
    }

    setAttempts(attempts + 1);

    if (guess === targetNumber) {
      setNumberGameWon(true);
      setNumberGameMessage(`🎉 Congratulations! You guessed it in ${attempts + 1} attempts!`);
    } else if (guess < targetNumber) {
      setNumberGameMessage('Too low! Try a higher number.');
    } else {
      setNumberGameMessage('Too high! Try a lower number.');
    }

    setNumberGuess('');
  };

  const handleRPSGame = (choice) => {
    const choices = ['rock', 'paper', 'scissors'];
    const computerChoice = choices[Math.floor(Math.random() * 3)];
    
    setRpsChoice(choice);
    setComputerChoice(computerChoice);
    
    let result = '';
    let newScore = { ...rpsScore };
    
    if (choice === computerChoice) {
      result = "It's a tie! 🤝";
    } else if (
      (choice === 'rock' && computerChoice === 'scissors') ||
      (choice === 'paper' && computerChoice === 'rock') ||
      (choice === 'scissors' && computerChoice === 'paper')
    ) {
      result = "You win! 🎉";
      newScore.player += 1;
    } else {
      result = "Computer wins! 😔";
      newScore.computer += 1;
    }
    
    setRpsResult(result);
    setRpsScore(newScore);
  };

  const resetNumberGame = () => {
    setTargetNumber(Math.floor(Math.random() * 100) + 1);
    setAttempts(0);
    setNumberGameWon(false);
    setNumberGameMessage('Guess a number between 1 and 100!');
    setNumberGuess('');
    setActiveGame('number');
  };

  const getRPSEmoji = (choice) => {
    switch (choice) {
      case 'rock': return '👊';
      case 'paper': return '📄';
      case 'scissors': return '✂️';
      default: return '';
    }
  };

  const renderGameMenu = () => (
    <div style={styles.gameMenu}>
      <h1 style={styles.gameMenuTitle}>🎮 Games 🎮</h1>
      <button 
        style={styles.gameButton}
        onMouseEnter={(e) => {
          e.target.style.backgroundColor = styles.gameButtonHover.backgroundColor;
          e.target.style.transform = styles.gameButtonHover.transform;
          e.target.style.boxShadow = styles.gameButtonHover.boxShadow;
        }}
        onMouseLeave={(e) => {
          e.target.style.backgroundColor = styles.gameButton.backgroundColor;
          e.target.style.transform = styles.gameButton.transform || 'none';
          e.target.style.boxShadow = styles.gameButton.boxShadow;
        }}
        onClick={() => setActiveGame('number')}
      >
        🔢 Guess the Number
      </button>
      <br />
      <button 
        style={styles.gameButton}
        onMouseEnter={(e) => {
          e.target.style.backgroundColor = styles.gameButtonHover.backgroundColor;
          e.target.style.transform = styles.gameButtonHover.transform;
          e.target.style.boxShadow = styles.gameButtonHover.boxShadow;
        }}
        onMouseLeave={(e) => {
          e.target.style.backgroundColor = styles.gameButton.backgroundColor;
          e.target.style.transform = styles.gameButton.transform || 'none';
          e.target.style.boxShadow = styles.gameButton.boxShadow;
        }}
        onClick={() => setActiveGame('rps')}
      >
        👊📄✂️ Rock Paper Scissors
      </button>
    </div>
  );

  const renderNumberGame = () => (
    <div style={styles.gameContainer}>
      <button 
        style={styles.backButton}
        onMouseEnter={(e) => {
          e.target.style.backgroundColor = styles.backButtonHover.backgroundColor;
        }}
        onMouseLeave={(e) => {
          e.target.style.backgroundColor = styles.backButton.backgroundColor;
        }}
        onClick={() => setActiveGame('menu')}
      >
        ← Back to Games
      </button>
      <h2 style={styles.gameTitle}>🔢 Guess the Number</h2>
      <p style={styles.infoMessage}>I'm thinking of a number between 1 and 100. Can you guess it?</p>
      
      {!numberGameWon && (
        <form onSubmit={handleNumberGame}>
          <input
            type="number"
            value={numberGuess}
            onChange={(e) => setNumberGuess(e.target.value)}
            placeholder="Enter your guess"
            style={styles.input}
            min="1"
            max="100"
            required
          />
          <br />
          <button 
            type="submit"
            style={styles.submitButton}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = styles.submitButtonHover.backgroundColor;
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = styles.submitButton.backgroundColor;
            }}
          >
            Submit Guess
          </button>
        </form>
      )}

      <div style={{
        ...styles.message,
        ...(numberGameWon ? styles.successMessage : 
            numberGameMessage.includes('Too') ? styles.errorMessage : styles.infoMessage)
      }}>
        {numberGameMessage}
      </div>

      {numberGameWon && (
        <button 
          style={styles.gameButton}
          onMouseEnter={(e) => {
            e.target.style.backgroundColor = styles.gameButtonHover.backgroundColor;
            e.target.style.transform = styles.gameButtonHover.transform;
            e.target.style.boxShadow = styles.gameButtonHover.boxShadow;
          }}
          onMouseLeave={(e) => {
            e.target.style.backgroundColor = styles.gameButton.backgroundColor;
            e.target.style.transform = styles.gameButton.transform || 'none';
            e.target.style.boxShadow = styles.gameButton.boxShadow;
          }}
          onClick={resetNumberGame}
        >
          Play Again
        </button>
      )}
    </div>
  );

  const renderRPS = () => (
    <div style={styles.gameContainer}>
      <button 
        style={styles.backButton}
        onMouseEnter={(e) => {
          e.target.style.backgroundColor = styles.backButtonHover.backgroundColor;
        }}
        onMouseLeave={(e) => {
          e.target.style.backgroundColor = styles.backButton.backgroundColor;
        }}
        onClick={() => setActiveGame('menu')}
      >
        ← Back to Games
      </button>
      <h2 style={styles.gameTitle}>🪨 Rock Paper Scissors</h2>
      <p style={styles.infoMessage}>Choose your weapon and beat the computer!</p>

      {/* Score Display */}
      <div style={styles.scoreDisplay}>
        <div style={styles.scoreItem}>
          <span style={styles.scoreLabel}>You:</span>
          <span style={styles.scoreValue}>{rpsScore.player}</span>
        </div>
        <div style={styles.scoreItem}>
          <span style={styles.scoreLabel}>Computer:</span>
          <span style={styles.scoreValue}>{rpsScore.computer}</span>
        </div>
      </div>

      {/* Game Choices */}
      <div style={styles.rpsChoices}>
        <button 
          style={styles.rpsButton}
          onClick={() => handleRPSGame('rock')}
        >
          👊 Rock
        </button>
        <button 
          style={styles.rpsButton}
          onClick={() => handleRPSGame('paper')}
        >
          📄 Paper
        </button>
        <button 
          style={styles.rpsButton}
          onClick={() => handleRPSGame('scissors')}
        >
          ✂️ Scissors
        </button>
      </div>

      {/* Game Result */}
      {rpsChoice && (
        <div style={styles.gameResult}>
          <div style={styles.choiceDisplay}>
            <div style={styles.choiceItem}>
              <span style={styles.choiceLabel}>Your choice:</span>
              <span style={styles.choiceEmoji}>{getRPSEmoji(rpsChoice)}</span>
            </div>
            <div style={styles.choiceItem}>
              <span style={styles.choiceLabel}>Computer's choice:</span>
              <span style={styles.choiceEmoji}>{getRPSEmoji(computerChoice)}</span>
            </div>
          </div>
          
          <div style={{
            ...styles.message,
            ...(rpsResult.includes('win') ? styles.successMessage : 
                rpsResult.includes('tie') ? styles.infoMessage : styles.errorMessage)
          }}>
            {rpsResult}
          </div>
        </div>
      )}

      {/* Reset Score Button */}
      <button 
        style={styles.resetButton}
        onClick={() => setRpsScore({ player: 0, computer: 0 })}
      >
        Reset Score
      </button>
    </div>
  );

  return (
    <div style={styles.container}>
      {/* Navbar */}
      <div style={styles.navbar}>
        <div style={styles.navbarLeft}>
          {user?.fullName}
        </div>
        <div style={styles.navbarRight}>
          <a 
            href="/home" 
            style={styles.navLink}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = styles.navLinkHover.backgroundColor;
              e.target.style.color = styles.navLinkHover.color;
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = styles.navLink.backgroundColor || 'transparent';
              e.target.style.color = styles.navLink.color;
            }}
          >
            Home
          </a>
          <a 
            href="/chat" 
            style={styles.navLink}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = styles.navLinkHover.backgroundColor;
              e.target.style.color = styles.navLinkHover.color;
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = styles.navLink.backgroundColor || 'transparent';
              e.target.style.color = styles.navLink.color;
            }}
          >
            Chat
          </a>
          <a 
            href="/job-portal" 
            style={styles.navLink}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = styles.navLinkHover.backgroundColor;
              e.target.style.color = styles.navLinkHover.color;
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = styles.navLink.backgroundColor || 'transparent';
              e.target.style.color = styles.navLink.color;
            }}
          >
            JobPortal
          </a>
          <a 
            href="/profile" 
            style={styles.navLink}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = styles.navLinkHover.backgroundColor;
              e.target.style.color = styles.navLinkHover.color;
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = styles.navLink.backgroundColor || 'transparent';
              e.target.style.color = styles.navLink.color;
            }}
          >
            Profile
          </a>
          <a 
            href="/task-history" 
            style={styles.navLink}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = styles.navLinkHover.backgroundColor;
              e.target.style.color = styles.navLinkHover.color;
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = styles.navLink.backgroundColor || 'transparent';
              e.target.style.color = styles.navLink.color;
            }}
          >
            TaskHistory
          </a>
          <a 
            href="/games" 
            style={styles.navLink}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = styles.navLinkHover.backgroundColor;
              e.target.style.color = styles.navLinkHover.color;
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = styles.navLink.backgroundColor || 'transparent';
              e.target.style.color = styles.navLink.color;
            }}
          >
            Games
          </a>
          <button 
            onClick={handleLogout}
            style={styles.logoutButton}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = styles.logoutButtonHover.backgroundColor;
              e.target.style.color = styles.logoutButtonHover.color;
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = styles.logoutButton.backgroundColor || 'transparent';
              e.target.style.color = styles.logoutButton.color;
            }}
          >
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div style={styles.mainContent}>
        {activeGame === 'menu' && renderGameMenu()}
        {activeGame === 'number' && renderNumberGame()}
        {activeGame === 'rps' && renderRPS()}
      </div>
    </div>
  );
};

export default Games;
