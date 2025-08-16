import { useState, useRef, useEffect } from "react";
import { Box, TextField, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";

const CodeInputContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  gap: theme.spacing(1),
  justifyContent: "center",
  alignItems: "center",
}));

const CodeDigitInput = styled(TextField)(({ theme }) => ({
  "& .MuiInputBase-input": {
    width: "50px",
    height: "50px",
    textAlign: "center",
    fontSize: "1.5rem",
    fontWeight: "bold",
    padding: 0,
    border: `2px solid ${theme.palette.primary.main}`,
    borderRadius: "8px",
  },
  "& .MuiOutlinedInput-root": {
    "& fieldset": {
      border: "none",
    },
  },
}));

interface CodeInputProps {
  length?: number;
  onComplete: (code: string) => void;
  error?: boolean;
  disabled?: boolean;
}

export default function CodeInput({ 
  length = 6, 
  onComplete, 
  error = false,
  disabled = false 
}: CodeInputProps) {
  const [values, setValues] = useState<string[]>(new Array(length).fill(""));
  const inputRefs = useRef<any[]>([]);

  useEffect(() => {
    if (inputRefs.current[0]) {
      const input = inputRefs.current[0].querySelector('input');
      if (input) input.focus();
    }
  }, []);

  useEffect(() => {
    if (values.every(value => value !== "")) {
      onComplete(values.join(""));
    }
  }, [values, onComplete]);

  const handleChange = (index: number, value: string) => {
    // permitir apenas digitos, nao foi possivel colocar um form-mask
    const digit = value.replace(/\D/g, "").slice(0, 1);
    
    const newValues = [...values];
    newValues[index] = digit;
    setValues(newValues);

    // avancar auto quando o input atual for preenchido (essa logica permite ctrl + c e ctrl + v)
    if (digit && index < length - 1) {
      const nextInput = inputRefs.current[index + 1]?.querySelector('input');
      if (nextInput) nextInput.focus();
    }
  };

  const handleKeyDown = (index: number, event: React.KeyboardEvent) => {
    if (event.key === "Backspace" && !values[index] && index > 0) {
      const prevInput = inputRefs.current[index - 1]?.querySelector('input');
      if (prevInput) prevInput.focus();
    }
  };

  const handlePaste = (event: React.ClipboardEvent) => {
    event.preventDefault();
    const pastedData = event.clipboardData.getData("text");
    const digits = pastedData.replace(/\D/g, "").slice(0, length);
    
    if (digits.length > 0) {
      const newValues = [...values];
      for (let i = 0; i < Math.min(digits.length, length); i++) {
        newValues[i] = digits[i];
      }
      setValues(newValues);
      
      // Focus appropriate input
      const nextIndex = Math.min(digits.length, length - 1);
      const nextInput = inputRefs.current[nextIndex]?.querySelector('input');
      if (nextInput) nextInput.focus();
    }
  };

  const clearValues = () => {
    setValues(new Array(length).fill(""));
    const firstInput = inputRefs.current[0]?.querySelector('input');
    if (firstInput) firstInput.focus();
  };

  useEffect(() => {
    (CodeInput as any).clearValues = clearValues;
  }, []);

  return (
    <Box>
      <CodeInputContainer>
        {values.map((value, index) => (
          <CodeDigitInput
            key={index}
            ref={(el) => { inputRefs.current[index] = el; }}
            value={value}
            onChange={(e) => handleChange(index, e.target.value)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            onPaste={handlePaste}
            disabled={disabled}
            error={error}
            inputProps={{
              maxLength: 1,
              autoComplete: "off",
            }}
          />
        ))}
      </CodeInputContainer>
      
      {error && (
        <Typography 
          variant="caption" 
          color="error" 
          sx={{ 
            display: "block", 
            textAlign: "center", 
            mt: 1 
          }}
        >
          Código inválido ou expirado
        </Typography>
      )}
    </Box>
  );
}
