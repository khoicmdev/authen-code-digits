import { useRef, useState, type CSSProperties } from "react";
import CodeInput from "./CodeInput";

const VALID_CODES = ["171019", "051218", "300323", "151125"];

export default function AuthCode() {
  const [verificationResult, setVerificationResult] = useState<{
    status: "success" | "error";
    message: string;
  } | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [code, setCode] = useState<string[]>(Array(6).fill(""));
  const inputRefs = useRef<HTMLInputElement[]>([]);

  const handleVerify = () => {
    setIsVerifying(true);
    setVerificationResult(null);
    // artificial delay
    setTimeout(() => {
      const finalCode = code.join("");
      if (VALID_CODES.includes(finalCode)) {
        setVerificationResult({
          message: 'Valid Code',
          status: 'success'
        });
      } else {
        setVerificationResult({
          message: 'Invalid Code',
          status: 'error'
        });
      }

      setIsVerifying(false);
    }, 1500);
  };

  const isDisabled = isVerifying || code.includes("");

  return (
    <div style={styles.container}>
      <h2>Enter Authentication Code</h2>
      <CodeInput
        setCode={setCode}
        code={code}
        isVerifying={isVerifying}
        inputRefs={inputRefs}
        setVerificationResult={setVerificationResult}
      />

      <button
        onClick={handleVerify}
        disabled={isDisabled}
        style={{
          ...styles.button,
          ...(isDisabled ? styles.buttonDisabled : {})
        }}
      >
        {isVerifying ? <span>Verifying...</span> : "Verify Code"}
      </button>

      {verificationResult && (
        <div
          style={{
            ...styles.message,
            color: verificationResult.status === "success" ? "green" : "red",
          }}
        >
          {verificationResult.message}
        </div>
      )}
    </div>
  );
}

const styles: { [key: string]: CSSProperties } = {
  container: {
    fontFamily: "system-ui, sans-serif",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "40px",
    maxWidth: "400px",
    margin: "0 auto",
    border: "1px solid #ccc",
    borderRadius: "12px",
    boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
  },
  button: {
    padding: "10px 24px",
    fontSize: "16px",
    cursor: "pointer",
    backgroundColor: "#007BFF",
    color: "#FFF",
    border: "none",
    borderRadius: "6px",
    transition: "background-color 0.2s",
  },
  buttonDisabled: {
    backgroundColor: "#CCCCCC",
    cursor: "not-allowed",
  },
  message: {
    marginTop: "20px",
    fontWeight: "bold",
  },
};
