import React, { useState, useEffect } from "react";
import AdminLayout from "../../components/layouts/AdminLayout";
import { useUsers } from "../../hooks/useUsers";
import type { UserFilters } from "../../types/admin";
import {
  Box,
  Typography,
  Card,
  CardContent,
  TextField,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  IconButton,
  Pagination,
  CircularProgress,
  Alert,
} from "@mui/material";
import { Block, Delete, Search } from "@mui/icons-material";

const UserManagement: React.FC = () => {
  const { users, loading, error, pagination, fetchUsers, blockUser, deleteUser } = useUsers();
  const [filters, setFilters] = useState<UserFilters>({
    page: 1,
    per_page: 15,
  });
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchUsers(filters);
  }, [filters]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setFilters(prev => ({ ...prev, search: searchTerm, page: 1 }));
  };

  const handlePageChange = (page: number) => {
    setFilters(prev => ({ ...prev, page }));
  };

  const handleBlockUser = async (id: number) => {
    try {
      await blockUser(id);
    } catch (err: any) {
      alert(err.message);
    }
  };

  const handleDeleteUser = async (id: number) => {
    if (window.confirm("Tem certeza que deseja excluir este usuário?")) {
      try {
        await deleteUser(id);
      } catch (err: any) {
        alert(err.message);
      }
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("pt-BR");
  };

  return (
    <AdminLayout>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Gerenciamento de Usuários
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Gerencie todos os usuários da plataforma
        </Typography>
      </Box>

      {/* Filtros */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Box component="form" onSubmit={handleSearch}>
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 3, mb: 2 }}>
              <Box sx={{ flex: 1, minWidth: "250px" }}>
                <TextField
                  fullWidth
                  label="Buscar"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Nome ou email..."
                  variant="outlined"
                  InputProps={{
                    startAdornment: <Search sx={{ mr: 1, color: "text.secondary" }} />,
                  }}
                />
              </Box>
              <Box sx={{ flex: 1, minWidth: "200px" }}>
                <TextField
                  fullWidth
                  label="Data de cadastro (início)"
                  type="date"
                  onChange={(e) => setFilters(prev => ({ ...prev, date_from: e.target.value, page: 1 }))}
                  variant="outlined"
                  InputLabelProps={{ shrink: true }}
                />
              </Box>
              <Box sx={{ flex: 1, minWidth: "200px" }}>
                <TextField
                  fullWidth
                  label="Data de cadastro (fim)"
                  type="date"
                  onChange={(e) => setFilters(prev => ({ ...prev, date_to: e.target.value, page: 1 }))}
                  variant="outlined"
                  InputLabelProps={{ shrink: true }}
                />
              </Box>
              <Box sx={{ display: "flex", alignItems: "end" }}>
                <Button
                  type="submit"
                  variant="contained"
                  startIcon={<Search />}
                  sx={{ height: "56px", px: 3 }}
                >
                  Buscar
                </Button>
              </Box>
            </Box>
          </Box>
        </CardContent>
      </Card>

      {/* Tabela de Usuários */}
      <Card>
        <CardContent>
          {error && (
            <Alert severity="error" sx={{ mb: 3 }}>
              {error}
            </Alert>
          )}
          
          {loading ? (
            <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
              <CircularProgress />
            </Box>
          ) : (
            <>
              <TableContainer component={Paper} elevation={0}>
                <Table>
                  <TableHead>
                    <TableRow sx={{ bgcolor: "grey.50" }}>
                      <TableCell sx={{ fontWeight: 600 }}>ID</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>Nome</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>Email</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>Data de Cadastro</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>Ações</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {users.map((user) => (
                      <TableRow key={user.id} hover>
                        <TableCell>#{user.id}</TableCell>
                        <TableCell>{user.name}</TableCell>
                        <TableCell>{user.email}</TableCell>
                        <TableCell>
                          <Chip
                            label={user.status}
                            color={user.status === "ativo" ? "success" : "error"}
                            size="small"
                            variant="outlined"
                          />
                        </TableCell>
                        <TableCell>{formatDate(user.created_at)}</TableCell>
                        <TableCell>
                          <Box sx={{ display: "flex", gap: 1 }}>
                            <IconButton
                              onClick={() => handleBlockUser(user.id)}
                              color={user.status === "ativo" ? "error" : "success"}
                              size="small"
                              title={user.status === "ativo" ? "Bloquear" : "Desbloquear"}
                            >
                              <Block fontSize="small" />
                            </IconButton>
                            <IconButton
                              onClick={() => handleDeleteUser(user.id)}
                              color="error"
                              size="small"
                              title="Excluir"
                            >
                              <Delete fontSize="small" />
                            </IconButton>
                          </Box>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>

              {/* Paginação */}
              {pagination.last_page > 1 && (
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mt: 3 }}>
                  <Typography variant="body2" color="text.secondary">
                    Mostrando {Math.min((pagination.current_page - 1) * pagination.per_page + 1, pagination.total)} até{" "}
                    {Math.min(pagination.current_page * pagination.per_page, pagination.total)} de{" "}
                    {pagination.total} resultados
                  </Typography>
                  <Pagination
                    count={pagination.last_page}
                    page={pagination.current_page}
                    onChange={(_, page) => handlePageChange(page)}
                    color="primary"
                    showFirstButton
                    showLastButton
                  />
                </Box>
              )}
            </>
          )}
        </CardContent>
      </Card>
    </AdminLayout>
  );
};

export default UserManagement;
