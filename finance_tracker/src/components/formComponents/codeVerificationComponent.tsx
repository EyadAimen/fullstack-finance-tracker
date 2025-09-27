// VerificationCodeInput.tsx
import { useState, useRef, useEffect } from 'react';
import styles from "./codeVerificationComponent.module.css";

interface VerificationCodeInputProps {
  value: string;
  setValue: (value: string) => void;
  label?: string;
  disabled?: boolean;
  length?: number;
}

const VerificationCodeInput: React.FC<VerificationCodeInputProps> = ({
  value,
  setValue,
  label = "",
  disabled = false,
  length = 6
}) => {
  const [values, setValues] = useState<string[]>(Array(length).fill(''));
  const inputRefs = useRef<(HTMLInputElement | null)[]>(Array(length).fill(null));

  // Update internal state when external value changes
  useEffect(() => {
    if (value.length <= length) {
      const newValues = Array(length).fill('');
      for (let i = 0; i < value.length; i++) {
        newValues[i] = value[i] || '';
      }
      setValues(newValues);
    }
  }, [value, length]);

  // Focus first input on mount
  useEffect(() => {
    if (inputRefs.current[0] && !disabled) {
      inputRefs.current[0].focus();
    }
  }, [disabled]);

  // Handle input change
  const handleChange = (index: number, inputValue: string) => {
    // Only allow single digit
    if (inputValue.length > 1) return;
    
    // Only allow numbers
    if (inputValue && !/^\d$/.test(inputValue)) return;

    const newValues = [...values];
    newValues[index] = inputValue;
    setValues(newValues);

    // Update parent component
    const code = newValues.join('');
    setValue(code);

    // Move to next input if current field is filled
    if (inputValue && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  // Handle backspace and navigation
  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace') {
      if (!values[index] && index > 0) {
        // Move to previous input if current is empty
        inputRefs.current[index - 1]?.focus();
      } else {
        // Clear current input
        const newValues = [...values];
        newValues[index] = '';
        setValues(newValues);
        setValue(newValues.join(''));
      }
    } else if (e.key === 'ArrowLeft' && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === 'ArrowRight' && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  // Handle paste
  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').replace(/\D/g, '');
    
    if (pastedData.length <= length) {
      const newValues = Array(length).fill('');
      for (let i = 0; i < pastedData.length; i++) {
        newValues[i] = pastedData[i];
      }
      setValues(newValues);
      setValue(newValues.join(''));
      
      // Focus next empty input or last input
      const nextIndex = Math.min(pastedData.length, length - 1);
      inputRefs.current[nextIndex]?.focus();
    }
  };

  // Handle focus
  const handleFocus = (index: number) => {
    inputRefs.current[index]?.select();
  };

  return (
    <div className={styles.verificationCodeContainer}>
      <div className={styles.verificationCodeInputs}>
        {values.map((val, index) => (
          <input
            key={index}
            ref={(el) => { inputRefs.current[index] = el; }}
            type="text"
            value={val}
            onChange={(e) => handleChange(index, e.target.value)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            onPaste={handlePaste}
            onFocus={() => handleFocus(index)}
            disabled={disabled}
            className={styles.verificationCodeInput}
            maxLength={1}
            autoComplete="off"
          />
        ))}
      </div>
    </div>
  );
};

export default VerificationCodeInput;