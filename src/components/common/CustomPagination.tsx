import React from "react";
import { Box, Stack, IconButton, Typography } from "@mui/material";
import { 
  KeyboardDoubleArrowLeft, 
  KeyboardArrowLeft, 
  KeyboardArrowRight, 
  KeyboardDoubleArrowRight 
} from "@mui/icons-material";

interface CustomPaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  disabled?: boolean;
}

const CustomPagination: React.FC<CustomPaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
  disabled = false,
}) => {
  // Função para gerar os números das páginas a serem exibidos
  const generatePageNumbers = () => {
    const pages: (number | string)[] = [];
    
    if (totalPages <= 7) {
      // Se há 7 ou menos páginas, mostra todas
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Lógica para mostrar páginas com "..." seguindo o padrão do Figma
      if (currentPage <= 3) {
        // Início: 1, 2, 3, 4, ..., última
        for (let i = 1; i <= Math.min(4, totalPages); i++) {
          pages.push(i);
        }
        if (totalPages > 4) {
          pages.push("...");
          pages.push(totalPages);
        }
      } else if (currentPage >= totalPages - 2) {
        // Final: 1, ..., últimas páginas
        pages.push(1);
        if (totalPages > 4) {
          pages.push("...");
        }
        for (let i = Math.max(totalPages - 3, 2); i <= totalPages; i++) {
          pages.push(i);
        }
      } else {
        // Meio: 1, ..., atual-1, atual, atual+1, ..., última
        pages.push(1);
        pages.push("...");
        pages.push(currentPage - 1);
        pages.push(currentPage);
        pages.push(currentPage + 1);
        pages.push("...");
        pages.push(totalPages);
      }
    }
    
    return pages;
  };

  const pageNumbers = generatePageNumbers();

  // Handlers para navegação
  const handleFirstPage = () => onPageChange(1);
  const handlePreviousPage = () => onPageChange(Math.max(1, currentPage - 1));
  const handleNextPage = () => onPageChange(Math.min(totalPages, currentPage + 1));
  const handleLastPage = () => onPageChange(totalPages);
  const handlePageClick = (page: number) => onPageChange(page);

  // Se há apenas uma página, não mostra a paginação
  if (totalPages <= 1) {
    return null;
  }

  return (
    <Box
      sx={{
        backgroundColor: "#E6EDF7",
        border: "1px solid #B0C7E6",
        borderRadius: "8px",
        display: "inline-flex",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      <Stack direction="row" spacing={0} alignItems="center">
        {/* Botão primeira página */}
        <IconButton
          onClick={handleFirstPage}
          disabled={disabled || currentPage === 1}
          sx={{
            width: "48px",
            height: "48px",
            borderRadius: 0,
            backgroundColor: "transparent",
            color: "#567BAD",
            borderRight: "1px solid #B0C7E6",
            "&:hover": {
              backgroundColor: "rgba(86, 123, 173, 0.1)",
            },
            "&.Mui-disabled": {
              color: "#B0C7E6",
            },
          }}
        >
          <KeyboardDoubleArrowLeft sx={{ fontSize: "20px" }} />
        </IconButton>

        {/* Botão página anterior */}
        <IconButton
          onClick={handlePreviousPage}
          disabled={disabled || currentPage === 1}
          sx={{
            width: "48px",
            height: "48px",
            borderRadius: 0,
            backgroundColor: "transparent",
            color: "#567BAD",
            borderRight: "1px solid #B0C7E6",
            "&:hover": {
              backgroundColor: "rgba(86, 123, 173, 0.1)",
            },
            "&.Mui-disabled": {
              color: "#B0C7E6",
            },
          }}
        >
          <KeyboardArrowLeft sx={{ fontSize: "20px" }} />
        </IconButton>

        {/* Números das páginas */}
        {pageNumbers.map((page, index) => (
          <Box
            key={`${page}-${index}`}
            sx={{
              width: "48px",
              height: "48px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRight: index < pageNumbers.length - 1 ? "1px solid #B0C7E6" : "none",
              backgroundColor: page === currentPage ? "#FCFDFF" : "transparent",
              cursor: typeof page === "number" && !disabled ? "pointer" : "default",
              "&:hover": {
                backgroundColor: typeof page === "number" && page !== currentPage && !disabled
                  ? "rgba(86, 123, 173, 0.1)"
                  : undefined,
              },
            }}
            onClick={() => {
              if (typeof page === "number" && !disabled) {
                handlePageClick(page);
              }
            }}
          >
            <Typography
              sx={{
                fontFamily: "Roboto",
                fontWeight: 400,
                fontSize: "16px",
                lineHeight: "1.171875em",
                letterSpacing: "-2%",
                color: page === currentPage ? "#004AAD" : "#567BAD",
                textAlign: "center",
              }}
            >
              {page}
            </Typography>
          </Box>
        ))}

        {/* Botão próxima página */}
        <IconButton
          onClick={handleNextPage}
          disabled={disabled || currentPage === totalPages}
          sx={{
            width: "48px",
            height: "48px",
            borderRadius: 0,
            backgroundColor: "transparent",
            color: "#567BAD",
            borderLeft: "1px solid #B0C7E6",
            "&:hover": {
              backgroundColor: "rgba(86, 123, 173, 0.1)",
            },
            "&.Mui-disabled": {
              color: "#B0C7E6",
            },
          }}
        >
          <KeyboardArrowRight sx={{ fontSize: "20px" }} />
        </IconButton>

        {/* Botão última página */}
        <IconButton
          onClick={handleLastPage}
          disabled={disabled || currentPage === totalPages}
          sx={{
            width: "48px",
            height: "48px",
            borderRadius: 0,
            backgroundColor: "transparent",
            color: "#567BAD",
            borderLeft: "1px solid #B0C7E6",
            "&:hover": {
              backgroundColor: "rgba(86, 123, 173, 0.1)",
            },
            "&.Mui-disabled": {
              color: "#B0C7E6",
            },
          }}
        >
          <KeyboardDoubleArrowRight sx={{ fontSize: "20px" }} />
        </IconButton>
      </Stack>
    </Box>
  );
};

export default CustomPagination;
