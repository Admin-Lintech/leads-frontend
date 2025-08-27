import { useState, useEffect, useMemo, useRef } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Chip,
  Stack,
  Button,
  CircularProgress,
  Alert,
  IconButton,
} from "@mui/material";
import { LocationOn, Schedule, ExpandMore, ExpandLess, Report, EmojiEvents } from "@mui/icons-material";
import { useAppDispatch, useAppSelector } from "@/stores";
import { getUserComplaints, clearError } from "@/stores/complaint";
import { useHeaderTabs } from "@/hooks/useHeaderTabs";
import { PageTitle } from "@/components/projects/styles";
import DashboardLayout from "@/layouts/DashboardLayout";
import dayjs from "dayjs";
import "dayjs/locale/pt-br";

export default function MyComplaints() {
  const dispatch = useAppDispatch();
  const { complaints, isLoading, error } = useAppSelector((state) => state.complaint);
  const user = useAppSelector((state) => state.auth.user);
  const { goToReports } = useHeaderTabs();
  const [expandedComplaints, setExpandedComplaints] = useState<Record<string, boolean>>({});
  const hasInitialized = useRef(false);

  const userId = useMemo(() => user?.id, [user?.id]);

  useEffect(() => {
    if (userId && !hasInitialized.current) {
      hasInitialized.current = true;
      dispatch(getUserComplaints(userId));
      goToReports();
    }
  }, [userId, dispatch, goToReports]);

  const handleExpand = (complaintId: string) => {
    setExpandedComplaints((prev) => ({
      ...prev,
      [complaintId]: !prev[complaintId],
    }));
  };

  const truncateText = (text: string, maxLength: number = 150) => {
    if (text.length <= maxLength) return text;
    return text.slice(0, maxLength);
  };

  const getComplaintTypeLabel = (type: string) => {
    const typeMap: Record<string, string> = {
      assedio: "Assédio",
      bullying: "Bullying",
      conteudo_inadequado: "Conteúdo Inadequado",
      spam: "Spam",
      fraude: "Fraude",
      outros: "Outros",
    };
    return typeMap[type] || type;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "#FF9800"; // Orange
      case "investigating":
        return "#2196F3"; // Blue
      case "resolved":
        return "#4CAF50"; // Green
      case "dismissed":
        return "#9E9E9E"; // Grey
      default:
        return "#00214E";
    }
  };

  const getStatusLabel = (status: string) => {
    const statusMap: Record<string, string> = {
      pending: "Pendente",
      investigating: "Em Investigação",
      resolved: "Resolvido",
      dismissed: "Dispensado",
    };
    return statusMap[status] || status;
  };

  if (isLoading) {
    return (
      <DashboardLayout>
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
          <CircularProgress size={48} />
        </Box>
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout>
        <Alert
          severity="error"
          sx={{
            borderRadius: "12px",
            marginBottom: 3,
          }}
        >
          {error}
        </Alert>
        <Button
          variant="contained"
          onClick={() => {
            dispatch(clearError());
            if (user?.id) {
              dispatch(getUserComplaints(user.id));
            }
          }}
          sx={{
            backgroundColor: "#004AAD",
            color: "#FFFFFF",
            fontWeight: 600,
            fontSize: "16px",
            padding: "12px 24px",
            borderRadius: "8px",
            textTransform: "none",
            "&:hover": {
              backgroundColor: "#003A8C",
            },
          }}
        >
          Tentar Novamente
        </Button>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      {/* Header */}
      <PageTitle>Minhas Denúncias</PageTitle>

      {/* Lista de denúncias */}
      {complaints.length > 0 ? (
        <Stack spacing={3}>
          {complaints.map((complaint) => (
            <Card
              key={complaint.id}
              sx={{
                border: "1px solid #B0C7E6",
                borderRadius: "15px",
                boxShadow: "none",
              }}
            >
              <CardContent sx={{ p: 4 }}>
                {/* Header da denúncia */}
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="flex-start"
                  sx={{ mb: 2 }}
                >
                  <Box sx={{ flex: 1 }}>
                    <Typography
                      variant="h6"
                      sx={{
                        fontSize: "1.125rem",
                        fontWeight: 700,
                        color: "#00214E",
                        mb: 0.5,
                      }}
                    >
                      Denúncia feita em {dayjs(complaint.created_at).locale("pt-br").format("DD/MM/YYYY")}
                    </Typography>
                    <Stack direction="row" alignItems="center" spacing={0.5}>
                      <Chip
                        label={getStatusLabel(complaint.status)}
                        size="small"
                        sx={{
                          bgcolor: getStatusColor(complaint.status),
                          color: "#fff",
                          fontSize: "12px",
                          height: 24,
                        }}
                      />
                    </Stack>
                  </Box>
                </Stack>

                {/* Informações do projeto denunciado */}
                {complaint.job_post && (
                  <Box
                    sx={{
                      backgroundColor: "#FCFDFF",
                      borderRadius: "12px",
                      padding: "24px",
                      border: "1px solid #B0C7E6",
                      mb: 3,
                    }}
                  >
                    {/* Header do projeto */}
                    <Stack
                      direction="row"
                      justifyContent="space-between"
                      alignItems="flex-start"
                      sx={{ mb: 2 }}
                    >
                      <Box sx={{ flex: 1 }}>
                        <Typography
                          variant="h6"
                          sx={{
                            fontSize: "1.125rem",
                            fontWeight: 700,
                            color: "#00214E",
                            mb: 0.5,
                          }}
                        >
                          {complaint.job_post.title}
                        </Typography>
                        <Stack direction="row" alignItems="center" spacing={0.5}>
                          <LocationOn
                            sx={{
                              fontSize: "16px",
                              color: "#00214E",
                            }}
                          />
                          <Typography
                            variant="body2"
                            sx={{
                              fontSize: "12px",
                              fontWeight: 600,
                              color: "#00214E",
                            }}
                          >
                            Localização não especificada
                          </Typography>
                        </Stack>
                      </Box>

                      {/* Ícones */}
                      <Stack direction="row" spacing={1}>
                        <IconButton size="small" sx={{ color: "#004AAD" }}>
                          <EmojiEvents />
                        </IconButton>
                        <IconButton size="small" sx={{ color: "#F44336" }}>
                          <Report />
                        </IconButton>
                      </Stack>
                    </Stack>

                    {/* Descrição do projeto */}
                    <Typography
                      variant="body2"
                      sx={{
                        color: "#00214E",
                        fontSize: "14px",
                        fontWeight: 400,
                        lineHeight: 1.5,
                        mb: 2,
                      }}
                    >
                      Descrição do projeto não disponível
                      {complaint.job_post.title.length > 50 && (
                        <Button
                          size="small"
                          onClick={() => handleExpand(`project-${complaint.id}`)}
                          sx={{
                            ml: 1,
                            textDecoration: "underline",
                            fontSize: "14px",
                            color: "#004AAD",
                            textTransform: "none",
                            p: 0,
                            minWidth: "auto",
                            "&:hover": {
                              backgroundColor: "transparent",
                            },
                          }}
                        >
                          {expandedComplaints[`project-${complaint.id}`] ? "Recolher" : "Expandir"}
                        </Button>
                      )}
                    </Typography>

                    {/* Data do projeto */}
                    <Stack direction="row" alignItems="center" spacing={0.5} sx={{ mb: 2 }}>
                      <Schedule
                        sx={{
                          fontSize: "14px",
                          color: "#00214E",
                        }}
                      />
                      <Typography
                        variant="caption"
                        sx={{
                          fontSize: "12px",
                          color: "#00214E",
                        }}
                      >
                        Projeto criado em data não disponível
                      </Typography>
                    </Stack>
                  </Box>
                )}

                {/* Detalhes da denúncia */}
                <Box
                  sx={{
                    backgroundColor: "#F8FAFC",
                    borderRadius: "12px",
                    padding: "16px",
                    border: "1px solid #E2E8F0",
                  }}
                >
                  <Typography
                    variant="subtitle2"
                    sx={{
                      color: "#004AAD",
                      fontWeight: 600,
                      fontSize: "14px",
                      mb: 2,
                    }}
                  >
                    Detalhes da Denúncia
                  </Typography>

                  <Stack spacing={1}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <Typography variant="body2" sx={{ color: "#00214E", fontWeight: 600, minWidth: "80px" }}>
                        Motivo:
                      </Typography>
                      <Typography variant="body2" sx={{ color: "#00214E" }}>
                        {getComplaintTypeLabel(complaint.type)}
                      </Typography>
                    </Box>

                    <Box sx={{ display: "flex", alignItems: "flex-start", gap: 1 }}>
                      <Typography variant="body2" sx={{ color: "#00214E", fontWeight: 600, minWidth: "80px", mt: 0.5 }}>
                        Detalhes:
                      </Typography>
                      <Typography variant="body2" sx={{ color: "#00214E", flex: 1 }}>
                        {expandedComplaints[complaint.id.toString()]
                          ? complaint.description
                          : truncateText(complaint.description)}
                        {complaint.description.length > 150 && (
                          <Button
                            size="small"
                            onClick={() => handleExpand(complaint.id.toString())}
                            sx={{
                              ml: 1,
                              textDecoration: "underline",
                              fontSize: "14px",
                              color: "#004AAD",
                              textTransform: "none",
                              p: 0,
                              minWidth: "auto",
                              "&:hover": {
                                backgroundColor: "transparent",
                              },
                            }}
                          >
                            {expandedComplaints[complaint.id.toString()] ? (
                              <>
                                Recolher <ExpandLess sx={{ fontSize: 14 }} />
                              </>
                            ) : (
                              <>
                                Expandir <ExpandMore sx={{ fontSize: 14 }} />
                              </>
                            )}
                          </Button>
                        )}
                      </Typography>
                    </Box>

                    {complaint.evidence_file_path && (
                      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                        <Typography variant="body2" sx={{ color: "#00214E", fontWeight: 600, minWidth: "80px" }}>
                          Anexo:
                        </Typography>
                        <Typography variant="body2" sx={{ color: "#004AAD" }}>
                          <a
                            href={complaint.evidence_file_path}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ color: "#004AAD", textDecoration: "underline" }}
                          >
                            Ver arquivo anexado
                          </a>
                        </Typography>
                      </Box>
                    )}
                  </Stack>
                </Box>
              </CardContent>
            </Card>
          ))}
        </Stack>
      ) : (
        <Box
          sx={{
            textAlign: "center",
            py: 8,
            backgroundColor: "#E6EDF7",
            borderRadius: "18px",
            border: "1px solid #B0C7E6",
          }}
        >
          <Typography
            variant="h6"
            sx={{
              color: "#001A3D",
              mb: 2,
              fontWeight: 600,
            }}
          >
            Você ainda não fez nenhuma denúncia
          </Typography>
          <Typography
            variant="body2"
            sx={{
              color: "#00214E",
              mb: 3,
            }}
          >
            Suas denúncias aparecerão aqui quando você denunciar algum conteúdo.
          </Typography>
        </Box>
      )}
    </DashboardLayout>
  );
}
