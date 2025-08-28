import type { FreelancerType } from "@/models/freelancerType";
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { getFreelancerTypes, getJobs, connectToJob } from "./projectAction";
import type { Job } from "@/models/job";
import type { PaginationResponse } from "@/interfaces/shared/response-types";

export interface ProjectFormData {
  title: string;
  freelancerTypeId: number | undefined;
  description: string;
  skills: number[];
  deadline: "asap" | "15-days" | "month" | "flexible" | undefined;
  budget: number | undefined;
  fullName: string;
  email: string;
  phone: string;
  serviceType: "local" | "remote" | undefined;
  files: File[];
}

export interface ProjectState {
  formData: ProjectFormData;
  isSubmitting: boolean;
  error: string | null;
  currentStep: "form" | "preview";
  freelancerTypes: FreelancerType[];
  jobs: Job[];
  jobsLoading: boolean;
  jobsError: string | null;
  connectingToJob: boolean;
  connectionError: string | null;
}

const initialState: ProjectState = {
  formData: {
    title: "",
    freelancerTypeId: undefined,
    description: "",
    skills: [],
    deadline: undefined,
    budget: undefined,
    fullName: "",
    email: "",
    phone: "",
    serviceType: undefined,
    files: [],
  },
  isSubmitting: false,
  error: null,
  currentStep: "form",
  freelancerTypes: [],
  jobs: [],
  jobsLoading: false,
  jobsError: null,
  connectingToJob: false,
  connectionError: null,
};

const projectSlice = createSlice({
  name: "project",
  initialState,
  reducers: {
    updateFormData: (state, action: PayloadAction<Partial<ProjectFormData>>) => {
      state.formData = { ...state.formData, ...action.payload };
    },
    setFormField: (state, action: PayloadAction<{ field: keyof ProjectFormData; value: any }>) => {
      const { field, value } = action.payload;
      (state.formData as any)[field] = value;
    },
    addSkill: (state, action: PayloadAction<number>) => {
      if (!state.formData.skills.includes(action.payload)) {
        state.formData.skills.push(action.payload);
      }
    },
    removeSkill: (state, action: PayloadAction<number>) => {
      state.formData.skills = state.formData.skills.filter((skill) => skill !== action.payload);
    },
    addFile: (state, action: PayloadAction<File>) => {
      state.formData.files.push(action.payload);
    },
    removeFile: (state, action: PayloadAction<number>) => {
      state.formData.files = state.formData.files.filter((_, index) => index !== action.payload);
    },
    setSubmitting: (state, action: PayloadAction<boolean>) => {
      state.isSubmitting = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    setCurrentStep: (state, action: PayloadAction<"form" | "preview">) => {
      state.currentStep = action.payload;
    },
    resetForm: (state) => {
      state.formData = initialState.formData;
      state.isSubmitting = false;
      state.error = null;
      state.currentStep = "form";
    },
  },
  // mais metodos para faciltiar a busca e chamada dos dados/stats
  extraReducers: (builder) => {
    builder
      .addCase(getFreelancerTypes.fulfilled, (state, action) => {
        state.freelancerTypes = action.payload;
      })
      .addCase(getJobs.pending, (state) => {
        state.jobsLoading = true;
        state.jobsError = null;
      })
      .addCase(getJobs.fulfilled, (state, action: PayloadAction<PaginationResponse<Job>>) => {
        state.jobsLoading = false;
        state.jobs = action.payload.data;
        state.jobsError = null;
      })
      .addCase(getJobs.rejected, (state, action) => {
        state.jobsLoading = false;
        state.jobsError = (action.payload as string) || "Erro ao buscar oportunidades";
      })
      .addCase(connectToJob.pending, (state) => {
        state.connectingToJob = true;
        state.connectionError = null;
      })
      .addCase(connectToJob.fulfilled, (state) => {
        state.connectingToJob = false;
        state.connectionError = null;
      })
      .addCase(connectToJob.rejected, (state, action) => {
        state.connectingToJob = false;
        state.connectionError = (action.payload as string) || "Erro ao conectar ao projeto";
      });
  },
});

export const {
  updateFormData,
  setFormField,
  addSkill,
  removeSkill,
  addFile,
  removeFile,
  setSubmitting,
  setError,
  setCurrentStep,
  resetForm,
} = projectSlice.actions;

export default projectSlice.reducer;
