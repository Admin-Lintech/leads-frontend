import React, { useEffect, useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  CircularProgress,
} from "@mui/material";
import AdminLayout from "@/layouts/AdminLayout";
import apiClient from "@/api/api";

const SETTINGS = [
  { key: "min_credit_value", label: "Valor mínimo de créditos" },
  { key: "max_credit_value", label: "Valor máximo de créditos" },
  { key: "credit_price", label: "Preço do crédito" },
];

export interface Setting {
  key: string;
  label: string;
  description: string;
}

const SettingsManagement: React.FC = () => {
  const [settings, setSettings] = useState<{ [key: string]: string }>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    apiClient
      .get("admin/settings")
      .then((res) => {
        setSettings(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError("Erro ao carregar configurações.");
        setLoading(false);
      });
  }, []);

  const handleChange = (key: string, value: string) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = async () => {
    setSaving(true);
    setError(null);
    setSuccess(null);
    try {
      const payload = {
        settings: SETTINGS.map((s) => ({ name: s.key, value: settings[s.key] })),
      };
      await apiClient.put("admin/settings", payload);
      setSuccess("Configurações salvas com sucesso.");
    } catch (e) {
      setError("Erro ao salvar configurações.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminLayout>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Configurações de Créditos
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Altere os valores mínimos, máximos e preço do crédito da plataforma
        </Typography>
      </Box>
      <Card>
        <CardContent>
          {loading ? (
            <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
              <CircularProgress />
            </Box>
          ) : (
            <Box component="form" sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
              {SETTINGS.map((setting) => (
                <TextField
                  key={setting.key}
                  label={setting.label}
                  value={settings[setting.key] || ""}
                  onChange={(e) => handleChange(setting.key, e.target.value)}
                  variant="outlined"
                  type={setting.key === "credit_price" ? "number" : "text"}
                  inputProps={{ step: setting.key === 'credit_price' ? '0.01' : '1' }}
                  fullWidth
                />
              ))}
              <Button variant="contained" color="primary" onClick={handleSave} disabled={saving}>
                {saving ? "Salvando..." : "Salvar"}
              </Button>
              {error && <Typography color="error">{error}</Typography>}
              {success && <Typography color="green">{success}</Typography>}
            </Box>
          )}
        </CardContent>
      </Card>
    </AdminLayout>
  );
};

export default SettingsManagement;
