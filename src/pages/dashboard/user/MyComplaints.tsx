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
  Divider,
  useTheme,
} from "@mui/material";
import { LocationOn, Report } from "@mui/icons-material";
import { useAppDispatch, useAppSelector } from "@/stores";
import { getUserComplaints, clearError } from "@/stores/complaint";
import { useHeaderTabs } from "@/hooks/useHeaderTabs";
import { PageTitle } from "@/components/projects/styles";
import DashboardLayout from "@/layouts/DashboardLayout";
import dayjs from "dayjs";
import "dayjs/locale/pt-br";
import type { CustomPalette } from "@/theme/palette";

export default function MyComplaints() {
  const dispatch = useAppDispatch();
  const { complaints, isLoading, error } = useAppSelector((state) => state.complaint);
  const user = useAppSelector((state) => state.auth.user);
  const { goToReports } = useHeaderTabs();
  const [expandedComplaints, setExpandedComplaints] = useState<Record<string, boolean>>({});
  const hasInitialized = useRef(false);
  const theme = useTheme();

  const userId = useMemo(() => user?.id, [user?.id]);

  const TEXT_MOCK =
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui";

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
        return (theme.palette as CustomPalette).primary.green; // Green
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
      <Divider sx={{ my: 6 }} />

      {/* Lista de denúncias */}
      {complaints.length > 0 ? (
        <Stack spacing={4}>
          {complaints.map((complaint) => (
            <Box key={complaint.id} border={1} borderColor="#B0C7E6" borderRadius="12px" p={3}>
              {/* Título da denúncia - fora do card */}
              <Typography
                variant="h5"
                sx={{
                  fontSize: "1.5rem",
                  fontWeight: 700,
                  color: "#004AAD",
                  mb: 3,
                  lineHeight: "1.171875em",
                  letterSpacing: "-2%",
                }}
              >
                Denúncia feita em {dayjs(complaint.created_at).locale("pt-br").format("DD/MM/YYYY")}
              </Typography>

              {/* Card do projeto denunciado */}
              {complaint.job_post && (
                <Card
                  sx={{
                    backgroundColor: "#FCFDFF",
                    border: "1px solid #B0C7E6",
                    borderRadius: "12px",
                    boxShadow: "none",
                    mb: 3,
                  }}
                >
                  <CardContent sx={{ p: 3 }}>
                    {/* Header do projeto com título e ícones */}
                    <Stack
                      direction="row"
                      justifyContent="space-between"
                      alignItems="flex-start"
                      sx={{ mb: 3 }}
                    >
                      <Box sx={{ flex: 1 }}>
                        <Typography
                          variant="h6"
                          sx={{
                            fontSize: "1.5rem",
                            fontWeight: 700,
                            color: "#001A3D",
                            mb: 0.5,
                            lineHeight: "1.171875em",
                            letterSpacing: "-2%",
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
                              fontSize: "16px",
                              fontWeight: 400,
                              color: "#00214E",
                              lineHeight: "1.171875em",
                              letterSpacing: "-2%",
                            }}
                          >
                            Belém - Pará
                          </Typography>
                        </Stack>
                      </Box>

                      {/* Ícones */}
                      <Stack direction="row" spacing={1.5}>
                        <Box
                          sx={{
                            width: 24,
                            height: 24,
                            backgroundColor: "#B3261E",
                            borderRadius: "50%",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <Report sx={{ fontSize: 14, color: "#FCFDFF" }} />
                        </Box>
                      </Stack>
                    </Stack>

                    {/* Descrição do projeto */}
                    <Typography
                      variant="body2"
                      sx={{
                        color: "#00214E",
                        fontSize: "16px",
                        fontWeight: 400,
                        lineHeight: "1.171875em",
                        letterSpacing: "-2%",
                        mb: 1,
                      }}
                    >
                      {expandedComplaints[`project-${complaint.id}`]
                        ? complaint.job_post.description || TEXT_MOCK
                        : truncateText(complaint.job_post.description || TEXT_MOCK, 150)}
                    </Typography>

                    {/* Expandir/Recolher descrição */}
                    {((complaint.job_post.description &&
                      complaint.job_post.description.length > 150) ||
                      (!complaint.job_post.description && 200 > 150)) && (
                      <Stack
                        direction="row"
                        justifyContent="flex-start"
                        alignItems="center"
                        spacing={1}
                        sx={{ mb: 3 }}
                      >
                        {!expandedComplaints[`project-${complaint.id}`] && (
                          <Typography
                            variant="body2"
                            sx={{
                              fontSize: "16px",
                              fontWeight: 400,
                              color: "#00214E",
                              lineHeight: "1.171875em",
                              letterSpacing: "-2%",
                            }}
                          ></Typography>
                        )}
                        <Button
                          size="small"
                          onClick={() => handleExpand(`project-${complaint.id}`)}
                          sx={{
                            textDecoration: "underline",
                            fontSize: "14px",
                            color: "#004AAD",
                            textTransform: "none",
                            p: 0,
                            minWidth: "auto",
                            fontWeight: 400,
                            lineHeight: "1.171875em",
                            letterSpacing: "-2%",
                            "&:hover": {
                              backgroundColor: "transparent",
                            },
                          }}
                        >
                          {expandedComplaints[`project-${complaint.id}`] ? "Recolher" : "Expandir"}
                        </Button>
                      </Stack>
                    )}

                    {/* Seção inferior com data/tags e botão */}
                    <Stack
                      direction="row"
                      justifyContent="space-between"
                      alignItems="flex-end"
                      spacing={3}
                    >
                      <Box sx={{ maxWidth: "336px" }}>
                        {/* Data do projeto */}
                        <Typography
                          variant="caption"
                          sx={{
                            fontSize: "12px",
                            color: "#00214E",
                            fontWeight: 400,
                            lineHeight: "1.171875em",
                            letterSpacing: "-2%",
                            mb: 1,
                            display: "block",
                          }}
                        >
                          Postado em{" "}
                          {complaint.job_post.created_at
                            ? dayjs(complaint.job_post.created_at)
                                .locale("pt-br")
                                .format("DD/MM/YYYY") + " às 20:12"
                            : "04/06/2025 às 20:12"}
                        </Typography>

                        {/* Tags do projeto */}
                        <Stack direction="row" spacing={0.5}>
                          <Chip
                            label="Remoto"
                            size="small"
                            sx={{
                              backgroundColor: "#004AAD",
                              color: "#E6EDF7",
                              borderRadius: "8px",
                              fontSize: "14px",
                              fontWeight: 400,
                              height: 28,
                              "& .MuiChip-label": {
                                px: 1.5,
                                lineHeight: "1.171875em",
                                letterSpacing: "-2%",
                              },
                            }}
                          />
                          <Chip
                            label="Tecnologia"
                            size="small"
                            sx={{
                              backgroundColor: "#004AAD",
                              color: "#E6EDF7",
                              borderRadius: "8px",
                              fontSize: "14px",
                              fontWeight: 400,
                              height: 28,
                              "& .MuiChip-label": {
                                px: 1.5,
                                lineHeight: "1.171875em",
                                letterSpacing: "-2%",
                              },
                            }}
                          />
                          <Chip
                            label="Sites"
                            size="small"
                            sx={{
                              backgroundColor: "#004AAD",
                              color: "#E6EDF7",
                              borderRadius: "8px",
                              fontSize: "14px",
                              fontWeight: 400,
                              height: 28,
                              "& .MuiChip-label": {
                                px: 1.5,
                                lineHeight: "1.171875em",
                                letterSpacing: "-2%",
                              },
                            }}
                          />
                          <Chip
                            label="Programação"
                            size="small"
                            sx={{
                              backgroundColor: "#004AAD",
                              color: "#E6EDF7",
                              borderRadius: "8px",
                              fontSize: "14px",
                              fontWeight: 400,
                              height: 28,
                              "& .MuiChip-label": {
                                px: 1.5,
                                lineHeight: "1.171875em",
                                letterSpacing: "-2%",
                              },
                            }}
                          />
                        </Stack>
                      </Box>
                    </Stack>
                  </CardContent>
                </Card>
              )}

              {/* Seção de detalhes da denúncia */}
              <Stack spacing={2}>
                <Typography
                  variant="body1"
                  sx={{
                    fontSize: "16px",
                    fontWeight: 400,
                    color: "#001A3D",
                    lineHeight: "1.5",
                    textAlign: "left",
                  }}
                >
                  <strong>Motivo:</strong> {getComplaintTypeLabel(complaint.type)}
                </Typography>

                <Typography
                  variant="body1"
                  sx={{
                    fontSize: "16px",
                    fontWeight: 400,
                    color: "#001A3D",
                    lineHeight: "1.5",
                    textAlign: "left",
                  }}
                >
                  <strong>Detalhes adicionais:</strong> {complaint.description}
                </Typography>

                <Typography
                  variant="body1"
                  sx={{
                    fontSize: "16px",
                    fontWeight: 400,
                    color: "#001A3D",
                    lineHeight: "1.5",
                    textAlign: "left",
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                  }}
                >
                  <strong>Status:</strong>
                  <Box
                    component="span"
                    sx={{
                      display: "inline-block",
                      px: 2,
                      py: 0.5,
                      borderRadius: "16px",
                      backgroundColor: getStatusColor(complaint.status),
                      color: "#FFFFFF",
                      fontSize: "14px",
                      fontWeight: 600,
                    }}
                  >
                    {getStatusLabel(complaint.status)}
                  </Box>
                </Typography>

                {complaint.response && (
                  <Typography
                    variant="body1"
                    sx={{
                      fontSize: "16px",
                      fontWeight: 400,
                      color: "#001A3D",
                      lineHeight: "1.5",
                      textAlign: "left",
                    }}
                  >
                    <strong>Resposta da moderação:</strong> {complaint.response}
                  </Typography>
                )}

                {complaint.files && complaint.files.length > 0 ? (
                  <Box>
                    <Typography
                      variant="body1"
                      sx={{
                        fontSize: "16px",
                        fontWeight: 400,
                        color: "#001A3D",
                        lineHeight: "1.5",
                        textAlign: "left",
                        mb: 1,
                      }}
                    >
                      <strong>Anexos ({complaint.files.length}):</strong>
                    </Typography>
                    <Stack spacing={1}>
                      {complaint.files.map((file: any, index: number) => (
                        <Box
                          key={index}
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 1,
                            p: 1.5,
                            border: "1px solid #B0C7E6",
                            borderRadius: "8px",
                            backgroundColor: "#F8FAFC",
                          }}
                        >
                          <Typography
                            variant="body2"
                            sx={{
                              fontSize: "14px",
                              fontWeight: 500,
                              color: "#00214E",
                              flex: 1,
                            }}
                          >
                            {file.original_name}
                          </Typography>
                          <a
                            href={file.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                              color: "#004AAD",
                              textDecoration: "underline",
                              fontSize: "14px",
                            }}
                          >
                            Abrir arquivo
                          </a>
                        </Box>
                      ))}
                    </Stack>
                  </Box>
                ) : (
                  <Typography
                    variant="body1"
                    sx={{
                      fontSize: "16px",
                      fontWeight: 400,
                      color: "#001A3D",
                      lineHeight: "1.5",
                      textAlign: "left",
                    }}
                  >
                    <strong>Anexos:</strong> Nenhum arquivo anexado
                  </Typography>
                )}
              </Stack>
            </Box>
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
