import type { ClipboardEvent, CSSProperties, Dispatch, SetStateAction, KeyboardEvent, ChangeEvent, RefObject } from "react";

interface CodeInputProps {
  setCode: Dispatch<SetStateAction<string[]>>;
  code: string[];
  isVerifying: boolean;
  setVerificationResult: Dispatch<SetStateAction<{ message: string; status: "success" | "error" } | null>>;
  inputRefs: RefObject<HTMLInputElement[]>;
}

export default function CodeInput({ setCode, code, isVerifying, inputRefs, setVerificationResult }: CodeInputProps) {
  const handleChange = (e: ChangeEvent<HTMLInputElement>, index: number) => {
    // only get latest value, also this trick override the value so only take the latest input
    const inputValue = e.target.value.slice(-1);
    setVerificationResult(null);
    // if the input value is not  a number, return;
    if (!/^\d*$/.test(inputValue)) {
      return;
    }

    // if the input is a valid number, force forcus to next input, if the last input, keep forcus here.
    if (index < code.length - 1 && inputValue) {
      inputRefs.current[index + 1]?.focus();
    }

    // set new code value
    setCode((prevCodes) => {
      const newCode = [...prevCodes];
      newCode[index] = inputValue;
      return newCode;
    });
  };


  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>, index: number) => {
    // handle backspace (delete) case when user delete code in current input
    // force focus to prev input to continue delete code
    // because keydown event happen before onChange -> move focus to next input will cause skipping and apply delete to that input
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    setVerificationResult(null);
    const codeLength = code.length;
    // get pasted data, then strip non-digits, and slice to max code.length -1 characters
    const clipboard = e.clipboardData.getData('text').replace(/\D/g, "").slice(0, codeLength);

    if (!clipboard) return

    const newCode = [...code];

    for (let i = 0; i < clipboard.length; i++) {
      newCode[i] = clipboard[i];
    }

    // set new code value
    setCode(newCode);

    // force focus next empty input or last input if all 6 digit were filled.
    // because index so we minus 1 on codeLength (6th input)
    const focusIndex = clipboard.length < codeLength ? clipboard.length : codeLength - 1;
    inputRefs.current[focusIndex]?.focus();
  };


  return (
    <div style={styles.inputContainer}>
      {code.map((digit, index) => (
        <input
          key={index}
          type="text"
          inputMode="numeric"
          ref={(el) => { inputRefs.current[index] = el }}
          style={styles.input}
          value={digit}
          onChange={(e) => handleChange(e, index)}
          onKeyDown={(e) => handleKeyDown(e, index)}
          onPaste={handlePaste}
          disabled={isVerifying}
        />
      ))}
    </div>
  )
}

// Basic inline styling for a clean UI
const styles: { [key: string]: CSSProperties } = {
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
  }
};