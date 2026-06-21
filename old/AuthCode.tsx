import { type CSSProperties, type ChangeEvent, type ClipboardEvent, type KeyboardEvent, useRef, useState } from 'react';

const AuthCodeApp = () => {
  const [code, setCode] = useState<string[]>(Array(6).fill(""));
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationResult, setVerificationResult] = useState<{ status: 'success' | 'error'; message: string } | null>(null);

  // Create an array of refs to manage focus between the 6 inputs
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Handle manual typing
  const handleChange = (e: ChangeEvent<HTMLInputElement>, index: number) => {
    const value = e.target.value;

    // Grab only the last character entered so it overrides the old one
    const char = value.slice(-1);

    // Stop if the entered character is not a digit
    if (!/^\d*$/.test(char)) return;

    const newCode = [...code];
    newCode[index] = char;
    setCode(newCode);

    // If a number was entered, automatically focus the next input
    if (char && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  // Handle backspace to jump to the previous input
  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === "Backspace" && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  // Handle copy-pasting a code
  const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();

    // Get pasted data, strip non-digits, and slice to max 6 characters
    const pastedData = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 6);

    if (!pastedData) return;

    const newCode = [...code];
    for (let i = 0; i < pastedData.length; i++) {
      newCode[i] = pastedData[i];
    }
    setCode(newCode);

    // Focus the next empty input, or the last input if all 6 were filled
    const focusIndex = pastedData.length < 6 ? pastedData.length : 5;
    inputRefs.current[focusIndex]?.focus();
  };

  // Verification function with artificial delay
  const handleVerify = () => {
    setIsVerifying(true);
    setVerificationResult(null);

    // Artificial delay of 1.5 seconds
    setTimeout(() => {
      const finalCode = code.join("");

      if (finalCode === "171019") {
        setVerificationResult({ status: 'success', message: 'Success! Code verified.' });
      } else {
        setVerificationResult({ status: 'error', message: 'Error: Invalid verification code.' });
      }

      setIsVerifying(false);
    }, 1500);
  };

  return (
    <div style={styles.container}>
      <h2>Enter Authentication Code</h2>
      <div style={styles.inputContainer}>
        {code.map((digit, index) => (
          <input
            key={index}
            ref={(el) => { inputRefs.current[index] = el; }}
            type="text"
            inputMode="numeric"
            value={digit}
            onChange={(e) => handleChange(e, index)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            onPaste={handlePaste}
            style={styles.input}
            disabled={isVerifying}
          />
        ))}
      </div>

      <button
        onClick={handleVerify}
        disabled={isVerifying || code.includes("")}
        style={styles.button}
      >
        {isVerifying ? "Verifying..." : "Verify Code"}
      </button>

      {verificationResult && (
        <div style={{
          ...styles.message,
          color: verificationResult.status === 'success' ? 'green' : 'red'
        }}>
          {verificationResult.message}
        </div>
      )}
    </div>
  );
};

// Basic inline styling for a clean UI
const styles: { [key: string]: CSSProperties } = {
  container: {
    fontFamily: 'system-ui, sans-serif',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '40px',
    maxWidth: '400px',
    margin: '0 auto',
    border: '1px solid #ccc',
    borderRadius: '12px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
  },
  inputContainer: {
    display: 'flex',
    gap: '10px',
    marginBottom: '20px'
  },
  input: {
    width: '40px',
    height: '50px',
    fontSize: '24px',
    textAlign: 'center',
    borderRadius: '8px',
    border: '1px solid #999',
    outline: 'none'
  },
  button: {
    padding: '10px 24px',
    fontSize: '16px',
    cursor: 'pointer',
    backgroundColor: '#007BFF',
    color: '#FFF',
    border: 'none',
    borderRadius: '6px',
    transition: 'background-color 0.2s'
  },
  message: {
    marginTop: '20px',
    fontWeight: 'bold'
  }
};

export default AuthCodeApp;