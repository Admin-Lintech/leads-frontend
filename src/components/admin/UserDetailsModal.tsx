import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  Chip,
} from "@mui/material";

interface User {
  id: number;
  name: string;
  email: string;
  status: string;
  credits: number;
  phone?: string | null;
  document?: string;
  address?: string;
  city?: string;
  state?: string;
  country?: string;
  postal_code?: string;
  district?: string;
  complement?: string;
  created_at: string;
  updated_at: string;
  deleted_at?: string | null;
  email_verified_at?: string | null;
}

interface UserDetailsModalProps {
  open: boolean;
  onClose: () => void;
  user: User | null;
  loading?: boolean;
}

const formatDate = (dateString: string | null | undefined) => {
  if (!dateString) return "Não informado";
  return new Date(dateString).toLocaleString("pt-BR");
};

const formatDocument = (document: string | undefined) => {
  if (!document) return "Não informado";
  const clean = document.replace(/\D/g, "");
  if (clean.length === 11) {
    // CPF: 000.000.000-00
    return clean.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, "$1.$2.$3-$4");
  } else if (clean.length === 14) {
    // CNPJ: 00.000.000/0000-00
    return clean.replace(/(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})/, "$1.$2.$3/$4-$5");
  }
  return document;
};

const formatPhone = (phone: string | null | undefined) => {
  if (!phone) return "Não informado";
  const clean = phone.replace(/\D/g, "");
  if (clean.length === 11) {
    // Celular: (00) 90000-0000
    return clean.replace(/(\d{2})(\d{5})(\d{4})/, "($1) $2-$3");
  } else if (clean.length === 10) {
    // Telefone fixo: (00) 0000-0000
    return clean.replace(/(\d{2})(\d{4})(\d{4})/, "($1) $2-$3");
  }
  return phone;
};

const UserDetailsModal: React.FC<UserDetailsModalProps> = ({
  open,
  onClose,
  user,
  loading = false,
}) => {
  if (loading) {
    return (
      <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
        <DialogContent>
          <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
            <Typography>Carregando...</Typography>
          </Box>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle 
        sx={{ 
          backgroundColor: "primary.main", 
          color: "white", 
          fontWeight: "bold" 
        }}
      >
        Detalhes do Usuário
      </DialogTitle>
      <DialogContent sx={{ p: 3 }}>
        {user ? (
          <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
            {/* Informações Básicas */}
            <Box>
              <Typography 
                variant="h6" 
                sx={{ 
                  mb: 2, 
                  fontWeight: "bold", 
                  color: "primary.main",
                  borderBottom: "2px solid",
                  borderColor: "primary.main",
                  pb: 1
                }}
              >
                Informações Básicas
              </Typography>
              <Box sx={{ 
                display: "grid", 
                gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, 
                gap: 2,
                p: 2,
                backgroundColor: "grey.50",
                borderRadius: 1
              }}>
                <Box>
                  <Typography variant="body2" color="text.secondary">ID</Typography>
                  <Typography variant="body1" fontWeight={500}>#{user.id}</Typography>
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary">Nome</Typography>
                  <Typography variant="body1" fontWeight={500}>{user.name}</Typography>
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary">Email</Typography>
                  <Typography variant="body1" fontWeight={500}>{user.email}</Typography>
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary">Status</Typography>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <Box
                      sx={{
                        width: 8,
                        height: 8,
                        borderRadius: "50%",
                        backgroundColor: user.status === "ativo" ? "success.main" : "error.main"
                      }}
                    />
                    <Typography 
                      variant="body1" 
                      fontWeight={500}
                      sx={{ color: user.status === "ativo" ? "success.main" : "error.main" }}
                    >
                      {user.status}
                    </Typography>
                  </Box>
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary">Créditos</Typography>
                  <Typography variant="h6" color="primary.main" fontWeight="bold">
                    {user.credits || 0}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary">Email Verificado</Typography>
                  <Chip
                    label={user.email_verified_at ? "Verificado" : "Não Verificado"}
                    size="small"
                    color={user.email_verified_at ? "success" : "error"}
                    variant="outlined"
                  />
                </Box>
              </Box>
            </Box>

            {/* Informações de Contato */}
            <Box>
              <Typography 
                variant="h6" 
                sx={{ 
                  mb: 2, 
                  fontWeight: "bold", 
                  color: "primary.main",
                  borderBottom: "2px solid",
                  borderColor: "primary.main",
                  pb: 1
                }}
              >
                Contato e Localização
              </Typography>
              <Box sx={{ 
                display: "grid", 
                gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, 
                gap: 2,
                p: 2,
                backgroundColor: "grey.50",
                borderRadius: 1
              }}>
                <Box>
                  <Typography variant="body2" color="text.secondary">Telefone</Typography>
                  <Typography variant="body1" fontWeight={500}>
                    {formatPhone(user.phone)}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary">Documento</Typography>
                  <Typography variant="body1" fontWeight={500}>
                    {formatDocument(user.document)}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary">Endereço</Typography>
                  <Typography variant="body1" fontWeight={500}>
                    {user.address || "Não informado"}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary">Complemento</Typography>
                  <Typography variant="body1" fontWeight={500}>
                    {user.complement || "Não informado"}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary">Bairro</Typography>
                  <Typography variant="body1" fontWeight={500}>
                    {user.district || "Não informado"}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary">CEP</Typography>
                  <Typography variant="body1" fontWeight={500}>
                    {user.postal_code || "Não informado"}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary">Cidade</Typography>
                  <Typography variant="body1" fontWeight={500}>
                    {user.city || "Não informado"}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary">Estado</Typography>
                  <Typography variant="body1" fontWeight={500}>
                    {user.state || "Não informado"}
                  </Typography>
                </Box>
              </Box>
            </Box>

            {/* Informações do Sistema */}
            <Box>
              <Typography 
                variant="h6" 
                sx={{ 
                  mb: 2, 
                  fontWeight: "bold", 
                  color: "primary.main",
                  borderBottom: "2px solid",
                  borderColor: "primary.main",
                  pb: 1
                }}
              >
                Informações do Sistema
              </Typography>
              <Box sx={{ 
                display: "grid", 
                gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" }, 
                gap: 2,
                p: 2,
                backgroundColor: "grey.50",
                borderRadius: 1
              }}>
                <Box>
                  <Typography variant="body2" color="text.secondary">Data de Cadastro</Typography>
                  <Typography variant="body1" fontWeight={500}>
                    {formatDate(user.created_at)}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary">Última Atualização</Typography>
                  <Typography variant="body1" fontWeight={500}>
                    {formatDate(user.updated_at)}
                  </Typography>
                </Box>
                {user.deleted_at && (
                  <>
                    <Box>
                      <Typography variant="body2" color="text.secondary">Status de Exclusão</Typography>
                      <Chip
                        label="USUÁRIO EXCLUÍDO"
                        size="small"
                        color="error"
                        variant="filled"
                      />
                    </Box>
                    <Box>
                      <Typography variant="body2" color="text.secondary">Data de Exclusão</Typography>
                      <Typography variant="body1" fontWeight={500} color="error.main">
                        {formatDate(user.deleted_at)}
                      </Typography>
                    </Box>
                  </>
                )}
              </Box>
            </Box>
          </Box>
        ) : (
          <Typography>Nenhum usuário selecionado.</Typography>
        )}
      </DialogContent>
      <DialogActions sx={{ p: 3 }}>
        <Button onClick={onClose} variant="contained" color="primary">
          Fechar
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default UserDetailsModal;