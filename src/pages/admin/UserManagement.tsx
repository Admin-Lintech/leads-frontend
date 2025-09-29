import React, { useState } from "react";
import AdminLayout from "@/layouts/AdminLayout";
import { usePagination } from "@/hooks/usePagination";
import { fetchUsersAdmin, blockUserAdmin, deleteUserAdmin, updateUserAdmin, fetchUserDetailsAdmin } from "@/stores/admin/adminUsersActions";
import UserDetailsModal from "@/components/admin/UserDetailsModal";
import type { UserFilters } from "@/types/admin";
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
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TableSortLabel,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import { Block, Delete, Search, Edit, Visibility } from "@mui/icons-material";
import { useAppDispatch } from "../../stores";
import { showToast, ToastSeverity } from "../../stores/toast";
import ConfirmationModal from "../../components/common/ConfirmationModal";

const UserManagement: React.FC = () => {
  const dispatch = useAppDispatch();
  const [searchTerm, setSearchTerm] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [sortBy, setSortBy] = useState("created_at");
  const [orderBy, setOrderBy] = useState<"asc" | "desc">("desc");
  const [hasPosted, setHasPosted] = useState<string>("");
  const [hasTraded, setHasTraded] = useState<string>("");

  // Estados para modal de confirmação
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [userToDelete, setUserToDelete] = useState<number | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Estados para modal de edição de créditos
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [userToEdit, setUserToEdit] = useState<any>(null);
  const [newCredits, setNewCredits] = useState<string>("");
  const [isUpdating, setIsUpdating] = useState(false);

  // Estados para modal de detalhes
  const [detailsModalOpen, setDetailsModalOpen] = useState(false);
  const [userDetails, setUserDetails] = useState<any>(null);
  const [loadingDetails, setLoadingDetails] = useState(false);

  // Filtro de usuários excluídos
  const [deletedFilter, setDeletedFilter] = useState<string>("exclude"); // 'exclude', 'only', 'all'

  const {
    pageData: users,
    isLoading: loading,
    totalPages,
    page: currentPage,
    setPage,
    updateFilters,
    updateItem,
    deleteItems,
  } = usePagination({
    key: "adminUsers",
    fetchData: fetchUsersAdmin,
    limit: 15,
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();

    const filters: UserFilters = {
      search: searchTerm || undefined,
      date_from: dateFrom || undefined,
      date_to: dateTo || undefined,
      order_by: sortBy,
      sort_by: orderBy,
      has_posted: hasPosted === "true" ? true : hasPosted === "false" ? false : undefined,
      has_traded: hasTraded === "true" ? true : hasTraded === "false" ? false : undefined,
      deleted_filter: deletedFilter,
    };

    updateFilters(filters);
  };

  const handleSort = (column: string) => {
    const isCurrentColumn = sortBy === column;
    const newOrder = isCurrentColumn && orderBy === "desc" ? "asc" : "desc";

    setSortBy(column);
    setOrderBy(newOrder);

    const filters: UserFilters = {
      search: searchTerm || undefined,
      date_from: dateFrom || undefined,
      date_to: dateTo || undefined,
      order_by: column,
      sort_by: newOrder,
      has_posted: hasPosted === "true" ? true : hasPosted === "false" ? false : undefined,
      has_traded: hasTraded === "true" ? true : hasTraded === "false" ? false : undefined,
      deleted_filter: deletedFilter,
    };

    updateFilters(filters);
  };

  const handlePageChange = (page: number) => {
    setPage(page);
  };

  const handleBlockUser = async (id: number) => {
    try {
      const result = await dispatch(blockUserAdmin(id)).unwrap();
      updateItem(result.userData, (user) => user.id === id);
      dispatch(
        showToast({
          message: "Status do usuário atualizado com sucesso!",
          severity: ToastSeverity.Success,
        })
      );
    } catch (error: any) {
      dispatch(
        showToast({
          message: error || "Erro ao atualizar status do usuário",
          severity: ToastSeverity.Error,
        })
      );
    }
  };

  const handleDeleteUser = async (id: number) => {
    setUserToDelete(id);
    setDeleteModalOpen(true);
  };

  const confirmDeleteUser = async () => {
    if (!userToDelete) return;

    try {
      setIsDeleting(true);
      await dispatch(deleteUserAdmin(userToDelete)).unwrap();
      deleteItems((user) => user.id === userToDelete);
      dispatch(
        showToast({
          message: "Usuário excluído com sucesso!",
          severity: ToastSeverity.Success,
        })
      );
    } catch (error: any) {
      dispatch(
        showToast({
          message: error || "Erro ao excluir usuário",
          severity: ToastSeverity.Error,
        })
      );
    } finally {
      setIsDeleting(false);
      setDeleteModalOpen(false);
      setUserToDelete(null);
    }
  };

  const handleCloseDeleteModal = () => {
    if (!isDeleting) {
      setDeleteModalOpen(false);
      setUserToDelete(null);
    }
  };

  const handleEditCredits = (user: any) => {
    setUserToEdit(user);
    setNewCredits(user.credits?.toString() || "0");
    setEditModalOpen(true);
  };

  const handleCloseEditModal = () => {
    if (!isUpdating) {
      setEditModalOpen(false);
      setUserToEdit(null);
      setNewCredits("");
    }
  };

  const handleUpdateCredits = async () => {
    if (!userToEdit || !newCredits) return;

    try {
      setIsUpdating(true);
      const result = await dispatch(updateUserAdmin({
        userId: userToEdit.id,
        userData: {
          name: userToEdit.name,
          email: userToEdit.email,
          credits: parseFloat(newCredits),
        },
      })).unwrap();
      
      updateItem(result.userData, (user) => user.id === userToEdit.id);
      dispatch(
        showToast({
          message: "Créditos atualizados com sucesso!",
          severity: ToastSeverity.Success,
        })
      );
      handleCloseEditModal();
    } catch (error: any) {
      dispatch(
        showToast({
          message: error || "Erro ao atualizar créditos",
          severity: ToastSeverity.Error,
        })
      );
    } finally {
      setIsUpdating(false);
    }
  };

  const handleViewUserDetails = async (userId: number) => {
    try {
      setLoadingDetails(true);
      setDetailsModalOpen(true);
      const details = await dispatch(fetchUserDetailsAdmin(userId)).unwrap();
      setUserDetails(details);
    } catch (error: any) {
      dispatch(
        showToast({
          message: error || "Erro ao carregar detalhes do usuário",
          severity: ToastSeverity.Error,
        })
      );
      setDetailsModalOpen(false);
    } finally {
      setLoadingDetails(false);
    }
  };

  const handleCloseDetailsModal = () => {
    if (!loadingDetails) {
      setDetailsModalOpen(false);
      setUserDetails(null);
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
                  value={dateFrom}
                  onChange={(e) => setDateFrom(e.target.value)}
                  variant="outlined"
                  InputLabelProps={{ shrink: true }}
                />
              </Box>
              <Box sx={{ flex: 1, minWidth: "200px" }}>
                <TextField
                  fullWidth
                  label="Data de cadastro (fim)"
                  type="date"
                  value={dateTo}
                  onChange={(e) => setDateTo(e.target.value)}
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
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 3, mb: 2 }}>
              <Box sx={{ flex: 1, minWidth: "200px" }}>
                <FormControl fullWidth variant="outlined">
                  <InputLabel>Publicou projetos</InputLabel>
                  <Select
                    value={hasPosted}
                    onChange={(e) => setHasPosted(e.target.value)}
                    label="Publicou projetos"
                  >
                    <MenuItem value="">Todos</MenuItem>
                    <MenuItem value="true">Sim</MenuItem>
                    <MenuItem value="false">Não</MenuItem>
                  </Select>
                </FormControl>
              </Box>
              <Box sx={{ flex: 1, minWidth: "200px" }}>
                <FormControl fullWidth variant="outlined">
                  <InputLabel>Fez conexões</InputLabel>
                  <Select
                    value={hasTraded}
                    onChange={(e) => setHasTraded(e.target.value)}
                    label="Fez conexões"
                  >
                    <MenuItem value="">Todos</MenuItem>
                    <MenuItem value="true">Sim</MenuItem>
                    <MenuItem value="false">Não</MenuItem>
                  </Select>
                </FormControl>
              </Box>
              <Box sx={{ flex: 1, minWidth: "200px" }}>
                <FormControl fullWidth variant="outlined">
                  <InputLabel>Status de Exclusão</InputLabel>
                  <Select
                    value={deletedFilter}
                    onChange={(e) => setDeletedFilter(e.target.value)}
                    label="Status de Exclusão"
                  >
                    <MenuItem value="exclude">Apenas Ativos</MenuItem>
                    <MenuItem value="only">Apenas Excluídos</MenuItem>
                    <MenuItem value="all">Todos</MenuItem>
                  </Select>
                </FormControl>
              </Box>
            </Box>
          </Box>
        </CardContent>
      </Card>

      {/* Tabela de Usuários */}
      <Card>
        <CardContent>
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
                      <TableCell
                        sx={{
                          fontWeight: 600,
                          cursor: "pointer",
                          "&:hover": { backgroundColor: "grey.100" },
                        }}
                        onClick={() => handleSort("id")}
                      >
                        <TableSortLabel
                          active={sortBy === "id"}
                          direction={sortBy === "id" ? orderBy : "asc"}
                        >
                          ID
                        </TableSortLabel>
                      </TableCell>
                      <TableCell
                        sx={{
                          fontWeight: 600,
                          cursor: "pointer",
                          "&:hover": { backgroundColor: "grey.100" },
                        }}
                        onClick={() => handleSort("name")}
                      >
                        <TableSortLabel
                          active={sortBy === "name"}
                          direction={sortBy === "name" ? orderBy : "asc"}
                        >
                          Nome
                        </TableSortLabel>
                      </TableCell>
                      <TableCell
                        sx={{
                          fontWeight: 600,
                          cursor: "pointer",
                          "&:hover": { backgroundColor: "grey.100" },
                        }}
                        onClick={() => handleSort("email")}
                      >
                        <TableSortLabel
                          active={sortBy === "email"}
                          direction={sortBy === "email" ? orderBy : "asc"}
                        >
                          Email
                        </TableSortLabel>
                      </TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
                      <TableCell
                        sx={{
                          fontWeight: 600,
                          cursor: "pointer",
                          "&:hover": { backgroundColor: "grey.100" },
                        }}
                        onClick={() => handleSort("credits")}
                      >
                        <TableSortLabel
                          active={sortBy === "credits"}
                          direction={sortBy === "credits" ? orderBy : "asc"}
                        >
                          Créditos
                        </TableSortLabel>
                      </TableCell>
                      <TableCell
                        sx={{
                          fontWeight: 600,
                          cursor: "pointer",
                          "&:hover": { backgroundColor: "grey.100" },
                        }}
                        onClick={() => handleSort("created_at")}
                      >
                        <TableSortLabel
                          active={sortBy === "created_at"}
                          direction={sortBy === "created_at" ? orderBy : "asc"}
                        >
                          Data de Cadastro
                        </TableSortLabel>
                      </TableCell>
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
                        <TableCell>
                          <Typography variant="body2" fontWeight={600} color="primary.main">
                            {user.credits || 0}
                          </Typography>
                        </TableCell>
                        <TableCell>{formatDate(user.created_at)}</TableCell>
                        <TableCell>
                          <Box sx={{ display: "flex", gap: 1 }}>
                            <IconButton
                              onClick={() => handleViewUserDetails(user.id)}
                              color="info"
                              size="small"
                              title="Ver detalhes"
                            >
                              <Visibility fontSize="small" />
                            </IconButton>
                            <IconButton
                              onClick={() => handleEditCredits(user)}
                              color="primary"
                              size="small"
                              title="Editar créditos"
                            >
                              <Edit fontSize="small" />
                            </IconButton>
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
              {totalPages > 1 && (
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mt: 3,
                  }}
                >
                  <Typography variant="body2" color="text.secondary">
                    Mostrando {Math.min((currentPage - 1) * 15 + 1, users.length)} até{" "}
                    {Math.min(currentPage * 15, users.length)} de {users.length} resultados na
                    página atual
                  </Typography>
                  <Pagination
                    count={totalPages}
                    page={currentPage}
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

      {/* Modal de Confirmação de Exclusão */}
      <ConfirmationModal
        open={deleteModalOpen}
        onClose={handleCloseDeleteModal}
        onConfirm={confirmDeleteUser}
        title="Excluir Usuário"
        message="Tem certeza que deseja excluir este usuário? Esta ação não pode ser desfeita e todos os dados do usuário serão removidos permanentemente."
        confirmText="Excluir"
        cancelText="Cancelar"
        isLoading={isDeleting}
        variant="danger"
      />

      {/* Modal de Edição de Créditos */}
      <Dialog open={editModalOpen} onClose={handleCloseEditModal} maxWidth="sm" fullWidth>
        <DialogTitle>Editar Créditos</DialogTitle>
        <DialogContent>
          {userToEdit && (
            <Box sx={{ pt: 2 }}>
              <Typography variant="body1" sx={{ mb: 2 }}>
                <strong>Usuário:</strong> {userToEdit.name} ({userToEdit.email})
              </Typography>
              <TextField
                fullWidth
                label="Quantidade de Créditos"
                type="number"
                value={newCredits}
                onChange={(e) => setNewCredits(e.target.value)}
                inputProps={{ min: 0, step: 1 }}
                disabled={isUpdating}
                variant="outlined"
              />
            </Box>
          )}
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button onClick={handleCloseEditModal} disabled={isUpdating}>
            Cancelar
          </Button>
          <Button
            onClick={handleUpdateCredits}
            variant="contained"
            disabled={isUpdating || !newCredits}
          >
            {isUpdating ? "Atualizando..." : "Salvar"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Modal de Detalhes do Usuário */}
      <UserDetailsModal
        open={detailsModalOpen}
        onClose={handleCloseDetailsModal}
        user={userDetails}
        loading={loadingDetails}
      />
    </AdminLayout>
  );
};

export default UserManagement;
