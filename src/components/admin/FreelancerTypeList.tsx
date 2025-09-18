import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Typography,
  Box,
  Tooltip,
  TablePagination,
  Chip,
} from "@mui/material";
import { Edit, Delete } from "@mui/icons-material";
import type { FreelancerType, Skill } from "@/stores/freelancerType/types";

interface FreelancerTypeListProps {
  freelancerTypes: FreelancerType[];
  loading: boolean;
  pagination: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
  };
  onEdit: (freelancerType: FreelancerType) => void;
  onDelete: (id: number) => void;
  onPageChange: (page: number) => void;
  onRowsPerPageChange: (rowsPerPage: number) => void;
}

const FreelancerTypeList: React.FC<FreelancerTypeListProps> = ({
  freelancerTypes = [],
  loading,
  pagination,
  onEdit,
  onDelete,
  onPageChange,
  onRowsPerPageChange,
}) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const formatSkills = (skills?: Skill[]) => {
    if (!skills || skills.length === 0) {
      return "Nenhuma habilidade";
    }

    const skillNames = skills.map(skill => skill.name);
    const firstThree = skillNames.slice(0, 3);
    const hasMore = skillNames.length > 3;

    return hasMore ? `${firstThree.join(", ")}...` : firstThree.join(", ");
  };

  const handleChangePage = (_: unknown, newPage: number) => {
    onPageChange(newPage + 1);
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    onRowsPerPageChange(parseInt(event.target.value, 10));
  };

  if (loading && (!freelancerTypes || freelancerTypes.length === 0)) {
    return (
      <Paper sx={{ p: 3, textAlign: "center" }}>
        <Typography>Carregando categorias...</Typography>
      </Paper>
    );
  }

  return (
    <Paper sx={{ width: "100%", mb: 2 }}>
      <TableContainer>
        <Table sx={{ minWidth: 650 }} aria-label="tabela de categorias">
          <TableHead>
            <TableRow sx={{ bgcolor: "#f5f5f5" }}>
              <TableCell sx={{ fontWeight: 600 }}>ID</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Nome</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Habilidades</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Data de Criação</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Última Atualização</TableCell>
              <TableCell sx={{ fontWeight: 600, textAlign: "center" }}>Ações</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {(freelancerTypes?.length === 0 || !freelancerTypes) ? (
              <TableRow>
                <TableCell colSpan={6} sx={{ textAlign: "center", py: 4 }}>
                  <Typography color="text.secondary">
                    Nenhuma categoria encontrada
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              freelancerTypes.map((freelancerType) => (
                <TableRow
                  key={freelancerType.id}
                  sx={{
                    "&:hover": {
                      backgroundColor: "rgba(0, 74, 173, 0.04)",
                    },
                  }}
                >
                  <TableCell>
                    <Chip
                      label={`#${freelancerType.id}`}
                      size="small"
                      sx={{
                        bgcolor: "#e3f2fd",
                        color: "#1976d2",
                        fontWeight: 500,
                      }}
                    />
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                      {freelancerType.name}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" color="text.secondary">
                      {formatSkills(freelancerType.skills)}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" color="text.secondary">
                      {formatDate(freelancerType.created_at)}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" color="text.secondary">
                      {formatDate(freelancerType.updated_at)}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: "flex", justifyContent: "center", gap: 1 }}>
                      <Tooltip title="Editar categoria">
                        <IconButton
                          onClick={() => onEdit(freelancerType)}
                          size="small"
                          sx={{
                            color: "#004AAD",
                            "&:hover": {
                              bgcolor: "rgba(0, 74, 173, 0.1)",
                            },
                          }}
                        >
                          <Edit fontSize="small" />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Excluir categoria">
                        <IconButton
                          onClick={() => onDelete(freelancerType.id)}
                          size="small"
                          sx={{
                            color: "#d32f2f",
                            "&:hover": {
                              bgcolor: "rgba(211, 47, 47, 0.1)",
                            },
                          }}
                        >
                          <Delete fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    </Box>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
      {pagination.total > 10 && (
        <TablePagination
          rowsPerPageOptions={[5, 10, 25, 50]}
          component="div"
          count={pagination.total}
          rowsPerPage={pagination.per_page}
          page={pagination.current_page - 1}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          labelRowsPerPage="Itens por página:"
          labelDisplayedRows={({ from, to, count }) =>
            `${from}-${to} de ${count !== -1 ? count : `mais de ${to}`}`
          }
        />
      )}
    </Paper>
  );
};

export default FreelancerTypeList;