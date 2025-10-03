import React from "react";
import {
  Box,
  Typography,
  Modal,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Divider,
  Chip,
  CircularProgress,
} from "@mui/material";

interface JobDetailsModalProps {
  open: boolean;
  onClose: () => void;
  jobDetails: any;
  loading: boolean;
}

const JobDetailsModal: React.FC<JobDetailsModalProps> = ({
  open,
  onClose,
  jobDetails,
  loading,
}) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("pt-BR");
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      aria-labelledby="job-details-modal"
      aria-describedby="job-details-description"
    >
      <Box
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: { xs: "90%", sm: "80%", md: "70%", lg: "60%" },
          maxWidth: 800,
          maxHeight: "90vh",
          bgcolor: "background.paper",
          boxShadow: 24,
          borderRadius: 2,
          overflow: "auto",
        }}
      >
        {loading ? (
          <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", py: 8 }}>
            <CircularProgress />
          </Box>
        ) : jobDetails ? (
          <>
            <DialogTitle
              sx={{
                bgcolor: "primary.main",
                color: "primary.contrastText",
                borderRadius: "8px 8px 0 0",
              }}
            >
              <Typography variant="h6" component="div">
                Detalhes do Projeto #{jobDetails.id}
              </Typography>
            </DialogTitle>

            <DialogContent sx={{ p: 3 }}>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
                {/* Informações Básicas */}
                <Box>
                  <Typography variant="h6" gutterBottom color="primary">
                    Informações Básicas
                  </Typography>
                  <Divider sx={{ mb: 2 }} />
                </Box>

                <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                  <Box sx={{ display: "flex", flexDirection: { xs: "column", sm: "row" }, gap: 2 }}>
                    <Box sx={{ flex: { xs: 1, sm: 2 } }}>
                      <Typography variant="subtitle2" color="text.secondary">
                        Título
                      </Typography>
                      <Typography variant="body1" sx={{ mb: 2 }}>
                        {jobDetails.title}
                      </Typography>
                    </Box>

                    <Box sx={{ flex: 1 }}>
                      <Typography variant="subtitle2" color="text.secondary">
                        Status
                      </Typography>
                      <Chip
                        label={jobDetails.status || "Ativo"}
                        color={jobDetails.status === "active" ? "success" : "default"}
                        size="small"
                        sx={{ mt: 0.5 }}
                      />
                    </Box>
                  </Box>

                  <Box>
                    <Typography variant="subtitle2" color="text.secondary">
                      Descrição
                    </Typography>
                    <Typography variant="body1" sx={{ mt: 0.5, whiteSpace: "pre-wrap" }}>
                      {jobDetails.description}
                    </Typography>
                  </Box>
                </Box>

                {/* Informações Financeiras */}
                <Box>
                  <Typography variant="h6" gutterBottom color="primary" sx={{ mt: 2 }}>
                    Informações Financeiras
                  </Typography>
                  <Divider sx={{ mb: 2 }} />
                </Box>

                <Box sx={{ display: "flex", flexDirection: { xs: "column", sm: "row" }, gap: 2 }}>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="subtitle2" color="text.secondary">
                      Orçamento
                    </Typography>
                    <Typography variant="h6" color="success.main" sx={{ mt: 0.5 }}>
                      {jobDetails.budget
                        ? `R$ ${Number(jobDetails.budget).toLocaleString("pt-BR", {
                            minimumFractionDigits: 2,
                          })}`
                        : "Não informado"}
                    </Typography>
                  </Box>

                  <Box sx={{ flex: 1 }}>
                    <Typography variant="subtitle2" color="text.secondary">
                      Tipo de Serviço
                    </Typography>
                    <Chip
                      label={jobDetails.is_digital ? "Digital" : "Presencial"}
                      color={jobDetails.is_digital ? "success" : "default"}
                      size="small"
                      sx={{ mt: 0.5 }}
                    />
                  </Box>
                </Box>

                {/* Informações do Criador */}
                <Box>
                  <Typography variant="h6" gutterBottom color="primary" sx={{ mt: 2 }}>
                    Criador do Projeto
                  </Typography>
                  <Divider sx={{ mb: 2 }} />
                </Box>

                <Box sx={{ display: "flex", flexDirection: { xs: "column", sm: "row" }, gap: 2 }}>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="subtitle2" color="text.secondary">
                      Nome
                    </Typography>
                    <Typography variant="body1" sx={{ mt: 0.5 }}>
                      {jobDetails.user?.name || "N/A"}
                    </Typography>
                  </Box>

                  <Box sx={{ flex: 1 }}>
                    <Typography variant="subtitle2" color="text.secondary">
                      Email
                    </Typography>
                    <Typography variant="body1" sx={{ mt: 0.5 }}>
                      {jobDetails.user?.email || "N/A"}
                    </Typography>
                  </Box>
                </Box>

                {/* Tipo de Freelancer */}
                <Box>
                  <Typography variant="h6" gutterBottom color="primary" sx={{ mt: 2 }}>
                    Tipo de Freelancer
                  </Typography>
                  <Divider sx={{ mb: 2 }} />
                </Box>

                <Box>
                  <Chip
                    label={jobDetails.freelancer_type?.name || "N/A"}
                    color="primary"
                    variant="outlined"
                    size="medium"
                  />
                </Box>

                {/* Skills */}
                {jobDetails.selectedSkills && jobDetails.selectedSkills.length > 0 && (
                  <>
                    <Box>
                      <Typography variant="h6" gutterBottom color="primary" sx={{ mt: 2 }}>
                        Habilidades Requeridas
                      </Typography>
                      <Divider sx={{ mb: 2 }} />
                    </Box>

                    <Box>
                      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                        {jobDetails.selectedSkills.map((skill: any) => (
                          <Chip
                            key={skill.id}
                            label={skill.name}
                            size="small"
                            color="secondary"
                            variant="outlined"
                          />
                        ))}
                      </Box>
                    </Box>
                  </>
                )}

                {/* Usuários que fizeram trade */}
                {jobDetails.usersTraded && jobDetails.usersTraded.length > 0 && (
                  <>
                    <Box>
                      <Typography variant="h6" gutterBottom color="primary" sx={{ mt: 2 }}>
                        Freelancers que se Candidataram ({jobDetails.usersTraded.length})
                      </Typography>
                      <Divider sx={{ mb: 2 }} />
                    </Box>

                    <Box>
                      <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                        {jobDetails.usersTraded.map((user: any) => (
                          <Box
                            key={user.id}
                            sx={{
                              p: 2,
                              border: 1,
                              borderColor: "divider",
                              borderRadius: 1,
                              bgcolor: "grey.50",
                            }}
                          >
                            <Typography variant="body2" fontWeight={500}>
                              {user.name}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {user.email}
                            </Typography>
                          </Box>
                        ))}
                      </Box>
                    </Box>
                  </>
                )}

                {/* Anexos */}
                {jobDetails.files && jobDetails.files.length > 0 && (
                  <>
                    <Box>
                      <Typography variant="h6" gutterBottom color="primary" sx={{ mt: 2 }}>
                        Anexos do Projeto ({jobDetails.files.length})
                      </Typography>
                      <Divider sx={{ mb: 2 }} />
                    </Box>

                    <Box>
                      <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                        {jobDetails.files.map((file: any) => (
                          <Box
                            key={file.id}
                            component="a"
                            href={file.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            sx={{
                              p: 2,
                              border: 1,
                              borderColor: "divider",
                              borderRadius: 1,
                              bgcolor: "grey.50",
                              textDecoration: "none",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "space-between",
                              transition: "all 0.2s",
                              "&:hover": {
                                bgcolor: "grey.100",
                                borderColor: "primary.main",
                              },
                            }}
                          >
                            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                              <Typography variant="body2" fontWeight={500} color="primary">
                                📎 {file.original_name}
                              </Typography>
                            </Box>
                            <Typography variant="caption" color="text.secondary">
                              {(file.size / 1024).toFixed(2)} KB
                            </Typography>
                          </Box>
                        ))}
                      </Box>
                    </Box>
                  </>
                )}

                {/* Datas */}
                <Box>
                  <Typography variant="h6" gutterBottom color="primary" sx={{ mt: 2 }}>
                    Datas
                  </Typography>
                  <Divider sx={{ mb: 2 }} />
                </Box>

                <Box sx={{ display: "flex", flexDirection: { xs: "column", sm: "row" }, gap: 2 }}>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="subtitle2" color="text.secondary">
                      Data de Criação
                    </Typography>
                    <Typography variant="body1" sx={{ mt: 0.5 }}>
                      {formatDate(jobDetails.created_at)}
                    </Typography>
                  </Box>

                  <Box sx={{ flex: 1 }}>
                    <Typography variant="subtitle2" color="text.secondary">
                      Última Atualização
                    </Typography>
                    <Typography variant="body1" sx={{ mt: 0.5 }}>
                      {formatDate(jobDetails.updated_at)}
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </DialogContent>

            <DialogActions sx={{ p: 3, pt: 0 }}>
              <Button
                onClick={onClose}
                variant="outlined"
                disabled={loading}
              >
                Fechar
              </Button>
            </DialogActions>
          </>
        ) : null}
      </Box>
    </Modal>
  );
};

export default JobDetailsModal;