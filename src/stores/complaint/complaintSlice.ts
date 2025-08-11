import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { ComplaintState } from "./complaintInterfaces";
import { createComplaint, getUserComplaints, getComplaintTypes } from "./complaintActions";
import type { Complaint } from "@/models/complaint";

const initialState: ComplaintState = {
  complaints: [],
  complaintTypes: [],
  isLoading: false,
  isSubmitting: false,
  error: null,
};

const complaintSlice = createSlice({
  name: "complaint",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearComplaints: (state) => {
      state.complaints = [];
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setSubmitting: (state, action: PayloadAction<boolean>) => {
      state.isSubmitting = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // Create Complaint
      .addCase(createComplaint.pending, (state) => {
        state.isSubmitting = true;
        state.error = null;
      })
      .addCase(createComplaint.fulfilled, (state) => {
        state.isSubmitting = false;
        state.error = null;
        // Adiciona a nova denúncia à lista local se necessário
        // Como a resposta não contém todos os campos, podemos apenas limpar o erro
      })
      .addCase(createComplaint.rejected, (state, action) => {
        state.isSubmitting = false;
        state.error = action.payload as string;
      })
      
      // Get User Complaints
      .addCase(getUserComplaints.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getUserComplaints.fulfilled, (state, action: PayloadAction<Complaint[]>) => {
        state.isLoading = false;
        state.complaints = action.payload;
        state.error = null;
      })
      .addCase(getUserComplaints.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      
      // Get Complaint Types
      .addCase(getComplaintTypes.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getComplaintTypes.fulfilled, (state, action) => {
        state.isLoading = false;
        state.complaintTypes = action.payload;
        state.error = null;
      })
      .addCase(getComplaintTypes.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearError, clearComplaints, setLoading, setSubmitting } = complaintSlice.actions;
export default complaintSlice.reducer;
