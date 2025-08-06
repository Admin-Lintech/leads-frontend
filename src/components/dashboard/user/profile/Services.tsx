import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import {
  Box,
  Typography,
  TextField,
  Grid,
  Stack,
  IconButton,
  Divider,
  Paper,
  Chip,
  Button,
  InputAdornment,
} from "@mui/material";
import { Edit, Add, LocationOn } from "@mui/icons-material";

interface ServiceData {
  serviceType: string;
  areasOfInterest: string[];
}

export default function Services() {
  const [formData, setFormData] = useState<ServiceData>({
    serviceType: "",
    areasOfInterest: [],
  });

  const [newArea, setNewArea] = useState("");

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAddArea = () => {
    if (newArea.trim() && !formData.areasOfInterest.includes(newArea.trim())) {
      setFormData((prev) => ({
        ...prev,
        areasOfInterest: [...prev.areasOfInterest, newArea.trim()],
      }));
      setNewArea("");
    }
  };

  const handleRemoveArea = (areaToRemove: string) => {
    setFormData((prev) => ({
      ...prev,
      areasOfInterest: prev.areasOfInterest.filter((area) => area !== areaToRemove),
    }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    console.log("Service data:", formData);
  };

  return (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        mb: 4,
        border: "1px solid",
        borderColor: "transparent",
        borderRadius: 2,
      }}
    >
      {/* Header */}
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
        <Typography
          variant="h6"
          sx={{
            color: "var(--layout-base-color)",
            fontWeight: 600,
          }}
        >
          Services
        </Typography>
        <Stack direction="row" alignItems="center" spacing={1}>
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            Editar serviços
          </Typography>
          <IconButton size="small" sx={{ color: "var(--layout-base-color)" }}>
            <Edit fontSize="small" />
          </IconButton>
        </Stack>
      </Stack>

      <Divider sx={{ mb: 3 }} />

      {/* Form */}
      <Box component="form" onSubmit={handleSubmit}>
        <Grid container spacing={3}>
          {/* Service Type */}
          <Grid size={{ xs: 12 }}>
            <TextField
              fullWidth
              label="Type of service your company offers"
              name="serviceType"
              value={formData.serviceType}
              onChange={handleChange}
              placeholder="Add service"
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <Stack direction="row" alignItems="center" spacing={0.5}>
                      <LocationOn fontSize="small" sx={{ color: "var(--layout-base-color)" }} />
                      <Typography variant="body2" sx={{ color: "var(--layout-base-color)" }}>
                        Local
                      </Typography>
                    </Stack>
                  </InputAdornment>
                ),
              }}
              sx={{
                '& .MuiOutlinedInput-root fieldset, \
                & .MuiOutlinedInput-root:hover fieldset, \
                & .MuiOutlinedInput-root.Mui-focused fieldset': {
                  borderColor: 'var(--layout-base-color)',
                },
                '& .MuiOutlinedInput-input, \
                & .MuiInputLabel-root, \
                & .MuiInputLabel-root.Mui-focused, \
                & .MuiSelect-icon': {
                  color: 'var(--layout-base-color)',
                },
              }}
              required
            />
          </Grid>

          {/* Areas of Interest */}
          <Grid size={{ xs: 12 }}>
            <Typography
              variant="body1"
              sx={{
                mb: 2,
                fontWeight: 500,
                color: "text.primary",
              }}
            >
              Áreas de interesse/Habilidades
            </Typography>

            {/* Current Areas */}
            {formData.areasOfInterest.length > 0 && (
              <Box sx={{ mb: 2 }}>
                <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                  {formData.areasOfInterest.map((area, index) => (
                    <Chip
                      key={index}
                      label={area}
                      onDelete={() => handleRemoveArea(area)}
                      sx={{
                        bgcolor: "var(--layout-base-color-light)",
                        color: "var(--layout-base-color)",
                        "& .MuiChip-deleteIcon": {
                          color: "var(--layout-base-color)",
                        },
                      }}
                    />
                  ))}
                </Stack>
              </Box>
            )}

            {/* Add New Area */}
            <Stack direction="row" spacing={1} alignItems="flex-end">
              <TextField
                label="Add new area of interest"
                value={newArea}
                onChange={(e) => setNewArea(e.target.value)}
                
                onKeyPress={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleAddArea();
                  }
                }}
                sx={{
                '& .MuiOutlinedInput-root fieldset, \
                & .MuiOutlinedInput-root:hover fieldset, \
                & .MuiOutlinedInput-root.Mui-focused fieldset': {
                  borderColor: 'var(--layout-base-color)',
                },
                '& .MuiOutlinedInput-input, \
                & .MuiInputLabel-root, \
                & .MuiInputLabel-root.Mui-focused, \
                & .MuiSelect-icon': {
                  color: 'var(--layout-base-color)',
                },
                flexGrow: 1 
              }}
                placeholder="e.g., Web Development, Design, Marketing"
              />
              <Button
                variant="outlined"
                onClick={handleAddArea}
                startIcon={<Add />}
                disabled={!newArea.trim()}
                sx={{
                  borderColor: "var(--layout-base-color)",
                  color: "var(--layout-base-color)",
                  "&:hover": {
                    borderColor: "var(--layout-base-color-dark)",
                    backgroundColor: "var(--layout-base-color-light)",
                  },
                }}
              >
                Add
              </Button>
            </Stack>
          </Grid>
        </Grid>
      </Box>
    </Paper>
  );
}
