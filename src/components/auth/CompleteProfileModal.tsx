import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  FormControl,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
  Box,
  Typography,
  CircularProgress,
  Alert,
} from "@mui/material";
import { useState } from "react";
import { isValidCPF, isValidCNPJ, formatCPF, formatCNPJ } from "../../utils/document-validation";

interface CompleteProfileModalProps {
  open: boolean;
  onComplete: (data: ProfileData) => void;
  loading?: boolean;
  error?: string;
}

interface ProfileData {
  accountType: 'individual' | 'company';
  document: string;
  companyName?: string;
}

export default function CompleteProfileModal({ 
  open, 
  onComplete, 
  loading = false,
  error 
}: CompleteProfileModalProps) {
  const [accountType, setAccountType] = useState<'individual' | 'company'>('individual');
  const [document, setDocument] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});

  const handleDocumentChange = (value: string) => {
    let formattedValue;
    if (accountType === 'individual') {
      formattedValue = formatCPF(value);
    } else {
      formattedValue = formatCNPJ(value);
    }
    setDocument(formattedValue);
    
    if (validationErrors.document) {
      setValidationErrors(prev => ({ ...prev, document: '' }));
    }
  };

  const handleSubmit = () => {
    const errors: Record<string, string> = {};
    
    if (!document) {
      errors.document = accountType === 'individual' ? 'CPF é obrigatório' : 'CNPJ é obrigatório';
    } else {
      if (accountType === 'individual' && !isValidCPF(document)) {
        errors.document = 'CPF inválido';
      } else if (accountType === 'company' && !isValidCNPJ(document)) {
        errors.document = 'CNPJ inválido';
      }
    }
    
    if (accountType === 'company' && !companyName.trim()) {
      errors.companyName = 'Razão social é obrigatória';
    }
    
    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors);
      return;
    }
    
    const profileData: ProfileData = {
      accountType,
      document: document.replace(/\D/g, ''),
    };
    
    if (accountType === 'company') {
      profileData.companyName = companyName.trim();
    }
    
    onComplete(profileData);
  };

  const handleAccountTypeChange = (value: 'individual' | 'company') => {
    setAccountType(value);
    setDocument('');
    setCompanyName('');
    setValidationErrors({});
  };

  return (
    <Dialog 
      open={open} 
      maxWidth="sm" 
      fullWidth
      disableEscapeKeyDown
      PaperProps={{
        sx: { borderRadius: 2 }
      }}
    >
      <DialogTitle>
        <Typography variant="h5" component="h2" fontWeight="bold">
          Complete seus dados
        </Typography>
        <Typography variant="body2" color="text.secondary" mt={1}>
          Para finalizar seu cadastro, precisamos de algumas informações adicionais.
        </Typography>
      </DialogTitle>
      
      <DialogContent>
        <Box sx={{ pt: 2 }}>
          {error && (
            <Alert severity="error" sx={{ mb: 3 }}>
              {error}
            </Alert>
          )}
          
          <FormControl component="fieldset" fullWidth sx={{ mb: 3 }}>
            <FormLabel component="legend" sx={{ mb: 2, fontWeight: 'medium' }}>
              Tipo de conta
            </FormLabel>
            <RadioGroup
              value={accountType}
              onChange={(e) => handleAccountTypeChange(e.target.value as 'individual' | 'company')}
              row
            >
              <FormControlLabel
                value="individual"
                control={<Radio />}
                label="Pessoa Física"
                sx={{ mr: 4 }}
              />
              <FormControlLabel
                value="company"
                control={<Radio />}
                label="Empresa"
              />
            </RadioGroup>
          </FormControl>

          {accountType === 'company' && (
            <TextField
              fullWidth
              label="Razão Social"
              value={companyName}
              onChange={(e) => {
                setCompanyName(e.target.value);
                if (validationErrors.companyName) {
                  setValidationErrors(prev => ({ ...prev, companyName: '' }));
                }
              }}
              error={!!validationErrors.companyName}
              helperText={validationErrors.companyName}
              sx={{ mb: 3 }}
              placeholder="Digite a razão social da empresa"
            />
          )}

          <TextField
            fullWidth
            label={accountType === 'individual' ? 'CPF' : 'CNPJ'}
            value={document}
            onChange={(e) => handleDocumentChange(e.target.value)}
            error={!!validationErrors.document}
            helperText={validationErrors.document}
            placeholder={
              accountType === 'individual' 
                ? 'Digite seu CPF' 
                : 'Digite o CNPJ da empresa'
            }
            inputProps={{
              maxLength: accountType === 'individual' ? 14 : 18
            }}
          />
        </Box>
      </DialogContent>
      
      <DialogActions sx={{ p: 3, pt: 0 }}>
        <Button
          onClick={handleSubmit}
          variant="contained"
          fullWidth
          size="large"
          disabled={loading}
          startIcon={loading ? <CircularProgress size={20} /> : null}
          sx={{
            py: 1.5,
            borderRadius: 2,
            textTransform: 'none',
            fontSize: '1.1rem',
            fontWeight: 'bold'
          }}
        >
          {loading ? 'Finalizando...' : 'Finalizar Cadastro'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
