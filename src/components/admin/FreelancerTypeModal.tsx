import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  IconButton,
  Typography,
  Box,
} from "@mui/material";
import { Close, Add as AddIcon, Delete as DeleteIcon } from "@mui/icons-material";
import type { FreelancerType, CreateFreelancerTypeData, UpdateFreelancerTypeData } from "../../stores/freelancerType/types";

interface FreelancerTypeModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: CreateFreelancerTypeData | UpdateFreelancerTypeData) => Promise<any>;
  freelancerType?: FreelancerType | null;
  loading?: boolean;
}

const FreelancerTypeModal: React.FC<FreelancerTypeModalProps> = ({
  open,
  onClose,
  onSubmit,
  freelancerType,
  loading = false,
}) => {
  const [name, setName] = useState("");
  const [error, setError] = useState<string>("");
  const [skills, setSkills] = useState<string[]>([""]);

  const isEditing = Boolean(freelancerType);

  useEffect(() => {
    if (open) {
      setName(freelancerType?.name || "");
      setError("");
      
      // Para edição, carregar skills existentes + um campo vazio para adicionar novas
      if (freelancerType?.skills) {
        const existingSkills = freelancerType.skills.map(skill => skill.name);
        setSkills([...existingSkills, ""]);
      } else {
        setSkills([""]);
      }
    }
  }, [open, freelancerType]);

  const handleAddSkillField = () => {
    setSkills([...skills, ""]);
  };

  const handleSkillChange = (index: number, value: string) => {
    const updatedSkills = [...skills];
    updatedSkills[index] = value;
    setSkills(updatedSkills);
    
    // Se é o último campo e tem conteúdo, adicionar novo campo vazio
    if (index === skills.length - 1 && value.trim()) {
      setSkills([...updatedSkills, ""]);
    }
  };

  const handleRemoveSkill = (index: number) => {
    if (skills.length > 1) {
      const updatedSkills = skills.filter((_, i) => i !== index);
      setSkills(updatedSkills);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name.trim()) {
      setError("Nome é obrigatório");
      return;
    }

    try {
      // Filtrar skills válidas (não vazias)
      const validSkills = skills.filter(skill => skill.trim()).map(skill => skill.trim());
      
      const data = isEditing 
        ? { 
            id: freelancerType!.id, 
            name: name.trim(),
            skills: validSkills
          }
        : { 
            name: name.trim(),
            skills: validSkills
          };
      
      await onSubmit(data);
      handleClose();
    } catch (error) {
      // Erro já é tratado na action
    }
  };

  const handleClose = () => {
    setName("");
    setError("");
    setSkills([""]);
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={() => {}}
      disableEscapeKeyDown
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: "12px",
          padding: "8px",
        },
      }}
    >
      <DialogTitle
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          pb: 2,
        }}
      >
        <Typography variant="h6" component="h2">
          {isEditing ? "Editar Tipo de Freelancer" : "Novo Tipo de Freelancer"}
        </Typography>
        <IconButton
          onClick={handleClose}
          disabled={loading}
          sx={{ color: "text.secondary" }}
        >
          <Close />
        </IconButton>
      </DialogTitle>

      <form onSubmit={handleSubmit}>
        <DialogContent sx={{ pt: 0 }}>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
            {/* Nome do FreelancerType */}
            <TextField
              label="Nome do Tipo de Freelancer"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setError("");
              }}
              error={Boolean(error)}
              helperText={error}
              fullWidth
              required
              disabled={loading}
              placeholder="Ex: Designer Gráfico, Desenvolvedor, etc."
              sx={{
                marginTop: 1,
                "& .MuiOutlinedInput-root": {
                  borderRadius: "8px",
                },
              }}
            />

            {/* Skills */}
            <Box>
              <Typography variant="h6" sx={{ mb: 2, color: "text.primary" }}>
                Habilidades
              </Typography>
              
              {skills.map((skill, index) => (
                <Box key={index} sx={{ display: "flex", gap: 1, mb: 2 }}>
                  <TextField
                    label={`Habilidade ${index + 1}`}
                    value={skill}
                    onChange={(e) => handleSkillChange(index, e.target.value)}
                    variant="outlined"
                    size="small"
                    fullWidth
                    disabled={loading}
                    placeholder="Ex: React, Photoshop, UI/UX..."
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: "8px",
                      },
                    }}
                  />
                  {skills.length > 1 && (
                    <IconButton
                      onClick={() => handleRemoveSkill(index)}
                      disabled={loading}
                      color="error"
                      sx={{
                        borderRadius: "8px",
                        border: "1px solid",
                        borderColor: "error.main",
                        width: "40px",
                        height: "40px",
                      }}
                    >
                      <DeleteIcon />
                    </IconButton>
                  )}
                </Box>
              ))}
              
              <Button
                startIcon={<AddIcon />}
                onClick={handleAddSkillField}
                variant="outlined"
                size="small"
                disabled={loading}
                sx={{
                  borderRadius: "8px",
                  textTransform: "none",
                  fontWeight: 500,
                  mt: 1,
                }}
              >
                Adicionar Skill
              </Button>
            </Box>
          </Box>
        </DialogContent>
        
        <DialogActions sx={{ px: 3, pb: 3, gap: 1 }}>
          <Button
            onClick={handleClose}
            disabled={loading}
            variant="outlined"
            sx={{
              borderRadius: "8px",
              textTransform: "none",
              fontWeight: 500,
            }}
          >
            Cancelar
          </Button>
          <Button 
            type="submit" 
            disabled={loading || !name.trim()}
            variant="contained"
            sx={{
              borderRadius: "8px",
              textTransform: "none",
              fontWeight: 500,
              bgcolor: "#004AAD",
              "&:hover": {
                bgcolor: "#003d8f",
              },
            }}
          >
            {loading ? "Salvando..." : isEditing ? "Salvar" : "Criar"}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default FreelancerTypeModal;
