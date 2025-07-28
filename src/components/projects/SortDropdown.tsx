import { useState } from "react";
import {
  Typography,
  Button,
  Menu,
  MenuItem,
  Stack,
  styled,
} from "@mui/material";
import { KeyboardArrowUp, KeyboardArrowDown } from "@mui/icons-material";

// Styled Components baseados no design do Figma
const SortLabel = styled(Typography)(() => ({
  fontWeight: 400,
  fontSize: "16px",
  color: "#004AAD",
  lineHeight: "1.171875em",
  letterSpacing: "-2%",
}));

const SortButton = styled(Button)(() => ({
  backgroundColor: "#004AAD",
  color: "#E6EDF7",
  borderRadius: "100px",
  fontSize: "16px",
  fontWeight: 400,
  textTransform: "none",
  padding: "8px 16px",
  minHeight: "auto",
  lineHeight: "1.171875em",
  letterSpacing: "-2%",
  "&:hover": {
    backgroundColor: "#003D8F",
  },
  "& .MuiButton-endIcon": {
    marginLeft: "8px",
    "& svg": {
      fontSize: "12px",
    },
  },
}));

const StyledMenu = styled(Menu)(() => ({
  "& .MuiPaper-root": {
    backgroundColor: "#FCFDFF",
    border: "1px solid #B0C7E6",
    borderRadius: "12px",
    boxShadow: "0px 4px 12px rgba(0, 74, 173, 0.15)",
    marginTop: "4px",
  },
}));

const StyledMenuItem = styled(MenuItem)(() => ({
  fontSize: "16px",
  fontWeight: 400,
  color: "#004AAD",
  padding: "12px 16px",
  lineHeight: "1.171875em",
  letterSpacing: "-2%",
  "&:hover": {
    backgroundColor: "#E6EDF7",
  },
  "&.Mui-selected": {
    backgroundColor: "#E6EDF7",
    fontWeight: 600,
  },
}));

interface SortDropdownProps {
  sortBy: "created_at" | "title" | "budget";
  orderBy: "asc" | "desc";
  onSortChange: (sortBy: "created_at" | "title" | "budget", orderBy: "asc" | "desc") => void;
}

interface SortOption {
  value: "created_at" | "title" | "budget";
  order: "asc" | "desc";
  label: string;
}

const sortOptions: SortOption[] = [
  { value: "created_at", order: "desc", label: "Mais recentes" },
  { value: "created_at", order: "asc", label: "Mais antigos" },
  { value: "title", order: "asc", label: "Título (A-Z)" },
  { value: "title", order: "desc", label: "Título (Z-A)" },
  { value: "budget", order: "desc", label: "Maior orçamento" },
  { value: "budget", order: "asc", label: "Menor orçamento" },
];

export default function SortDropdown({ sortBy, orderBy, onSortChange }: SortDropdownProps) {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleSortSelect = (option: SortOption) => {
    onSortChange(option.value, option.order);
    handleClose();
  };

  // Encontrar a opção selecionada atual
  const currentOption = sortOptions.find(
    (option) => option.value === sortBy && option.order === orderBy
  );

  return (
    <Stack direction="row" alignItems="center" spacing={3}>
      <SortLabel>Ordenar por</SortLabel>
      
      <SortButton
        onClick={handleClick}
        endIcon={open ? <KeyboardArrowUp /> : <KeyboardArrowDown />}
        aria-controls={open ? "sort-menu" : undefined}
        aria-haspopup="true"
        aria-expanded={open ? "true" : undefined}
      >
        {currentOption?.label || "Mais recentes"}
      </SortButton>

      <StyledMenu
        id="sort-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        MenuListProps={{
          "aria-labelledby": "sort-button",
        }}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "left",
        }}
      >
        {sortOptions.map((option, index) => (
          <StyledMenuItem
            key={index}
            selected={option.value === sortBy && option.order === orderBy}
            onClick={() => handleSortSelect(option)}
          >
            {option.label}
          </StyledMenuItem>
        ))}
      </StyledMenu>
    </Stack>
  );
}
