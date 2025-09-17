import React, { useEffect, useState } from "react";
import AdminLayout from "@/components/layouts/AdminLayout";
import {
  Typography,
  Paper,
  Box,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  DialogContentText,
} from "@mui/material";
import { Add, Category } from "@mui/icons-material";
import { useAppDispatch, useAppSelector } from "@/stores";
import {
  fetchFreelancerTypes,
  createFreelancerType,
  updateFreelancerTypeAction,
  deleteFreelancerType,
} from "@/stores/freelancerType/freelancerTypeActions";
import { clearError } from "@/stores/freelancerType/freelancerTypeSlice";
import FreelancerTypeList from "@/components/admin/FreelancerTypeList";
import FreelancerTypeModal from "@/components/admin/FreelancerTypeModal";
import type { FreelancerType, CreateFreelancerTypeData, UpdateFreelancerTypeData } from "@/stores/freelancerType/types";

const FreelancerTypeManagement: React.FC = () => {
  const dispatch = useAppDispatch();
  const { freelancerTypes, loading, error, pagination } = useAppSelector(
    (state) => state.freelancerType
  );

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedFreelancerType, setSelectedFreelancerType] = useState<FreelancerType | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [freelancerTypeToDelete, setFreelancerTypeToDelete] = useState<number | null>(null);

  useEffect(() => {
    dispatch(fetchFreelancerTypes());
  }, [dispatch]);

  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => {
        dispatch(clearError());
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [error, dispatch]);

  const handleCreateNew = () => {
    setSelectedFreelancerType(null);
    setModalOpen(true);
  };

  const handleEdit = (freelancerType: FreelancerType) => {
    setSelectedFreelancerType(freelancerType);
    setModalOpen(true);
  };

  const handleDelete = (id: number) => {
    setFreelancerTypeToDelete(id);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = async () => {
    if (freelancerTypeToDelete) {
      try {
        await dispatch(deleteFreelancerType(freelancerTypeToDelete));
        setDeleteDialogOpen(false);
        setFreelancerTypeToDelete(null);
        // Recarregar a lista após excluir
        dispatch(fetchFreelancerTypes());
      } catch (error) {
        // Erro já é tratado na action
      }
    }
  };

  const handleModalSubmit = async (data: CreateFreelancerTypeData | UpdateFreelancerTypeData) => {
    try {
      if ("id" in data) {
        await dispatch(updateFreelancerTypeAction(data));
      } else {
        await dispatch(createFreelancerType(data));
      }
      setModalOpen(false);
      setSelectedFreelancerType(null);
      // Recarregar a lista após criar/editar
      dispatch(fetchFreelancerTypes());
    } catch (error) {
      // Erro já é tratado na action
      throw error;
    }
  };

  const handlePageChange = (_page: number) => {
    // Como não temos paginação real, apenas recarregamos os dados
    dispatch(fetchFreelancerTypes());
  };

  const handleRowsPerPageChange = (_rowsPerPage: number) => {
    // Como não temos paginação real, apenas recarregamos os dados
    dispatch(fetchFreelancerTypes());
  };

  return (
    <AdminLayout>
      <Box sx={{ mb: 4 }}>
        <Paper
          sx={{
            p: 3,
            borderRadius: "12px",
            background: "linear-gradient(135deg, #004AAD 0%, #0066CC 100%)",
            color: "white",
            mb: 3,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2 }}>
            <Category sx={{ fontSize: 32 }} />
            <Typography variant="h4" sx={{ fontWeight: 600 }}>
              Gerenciar Categorias
            </Typography>
          </Box>
          <Typography variant="body1" sx={{ opacity: 0.9 }}>
            Gerencie as categorias de freelancers disponíveis na plataforma. 
            Aqui você pode criar, editar e excluir tipos de profissionais.
          </Typography>
        </Paper>

        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
          <Typography variant="h5" sx={{ fontWeight: 600, color: "#001A3D" }}>
            Lista de Categorias ({pagination.total} total)
          </Typography>
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={handleCreateNew}
            disabled={loading}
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
            Nova Categoria
          </Button>
        </Box>

        {error && (
          <Paper
            sx={{
              p: 2,
              mb: 2,
              bgcolor: "#ffebee",
              borderLeft: "4px solid #f44336",
            }}
          >
            <Typography color="error" variant="body2">
              {error}
            </Typography>
          </Paper>
        )}

        <FreelancerTypeList
          freelancerTypes={freelancerTypes}
          loading={loading}
          pagination={pagination}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onPageChange={handlePageChange}
          onRowsPerPageChange={handleRowsPerPageChange}
        />
      </Box>

      {/* Modal de Criação/Edição */}
      <FreelancerTypeModal
        open={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setSelectedFreelancerType(null);
        }}
        onSubmit={handleModalSubmit}
        freelancerType={selectedFreelancerType}
        loading={loading}
      />

      {/* Dialog de Confirmação de Exclusão */}
      <Dialog
        open={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Confirmar Exclusão</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Tem certeza de que deseja excluir esta categoria? Esta ação não pode ser desfeita.
            <br />
            <strong>Atenção:</strong> Projetos associados a esta categoria podem ser afetados.
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ p: 3, gap: 1 }}>
          <Button
            onClick={() => setDeleteDialogOpen(false)}
            variant="outlined"
            sx={{ textTransform: "none" }}
          >
            Cancelar
          </Button>
          <Button
            onClick={confirmDelete}
            variant="contained"
            color="error"
            disabled={loading}
            sx={{ textTransform: "none" }}
          >
            {loading ? "Excluindo..." : "Excluir"}
          </Button>
        </DialogActions>
      </Dialog>
    </AdminLayout>
  );
};

export default FreelancerTypeManagement;