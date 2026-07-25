import { styled } from "@mui/material/styles";
import {
  Radio as MuiRadio,
  type RadioProps as MuiRadioProps,
} from "@mui/material";

// Тип для вариантов
export type RadioVariant = "inactive" | "active";

// Интерфейс пропсов
export interface RadioProps extends Omit<MuiRadioProps, "color"> {
  variant?: RadioVariant;
}
export interface StyledRadioVariantProps {
  variant?: RadioVariant;
}

// Стилизованный Checkbox
export const StyledRadioButton = styled(MuiRadio, {
  shouldForwardProp: (prop) => prop !== "variant",
})<StyledRadioVariantProps>(({ variant = "inactive" }) => {
  // Базовые стили для всех вариантов
  const baseStyles = {
    padding: "8px",
    borderRadius: "50%",
    transition: "all 0.2s ease",
    "& .MuiSvgIcon-root": {
      fontSize: 24,
      transition: "all 0.2s ease",
    },
  };

  // Стили для Inactive варианта
  const inactiveStyles = {
    color: "#c2c2c2",
    "&:hover": {
      backgroundColor: "rgba(94, 71, 210, 0.04)",
      color: "#5e47d2",
      "& .MuiSvgIcon-root": {
        color: "#5e47d2",
      },
    },
    "&:active": {
      backgroundColor: "rgba(94, 71, 210, 0.08)",
      transform: "scale(0.95)",
    },
    "&:focus": {
      outline: "2px solid #5e47d2",
      outlineOffset: "2px",
      borderRadius: "50%",
    },
    "&.Mui-checked": {
      color: "#5e47d2",
      "&:hover": {
        backgroundColor: "rgba(94, 71, 210, 0.04)",
      },
      "& .MuiSvgIcon-root": {
        color: "#5e47d2",
      },
    },
    "&.Mui-disabled": {
      color: "#e0e0e0",
      cursor: "not-allowed",
      "&:hover": {
        backgroundColor: "transparent",
      },
      "&.Mui-checked": {
        color: "#b3a8e8",
        "& .MuiSvgIcon-root": {
          color: "#b3a8e8",
        },
      },
    },
  };

  const activeStyles = {
    color: "#5e47d2",
    "&:hover": {
      backgroundColor: "rgba(94, 71, 210, 0.04)",
      color: "#694df9",
      "& .MuiSvgIcon-root": {
        color: "#694df9",
      },
    },
    "&:active": {
      backgroundColor: "rgba(94, 71, 210, 0.08)",
      transform: "scale(0.95)",
      "& .MuiSvgIcon-root": {
        color: "#220f80",
      },
    },
    "&:focus": {
      outline: "2px solid #5e47d2",
      outlineOffset: "2px",
      borderRadius: "50%",
    },
    "&.Mui-checked": {
      color: "#5e47d2",
      "&:hover": {
        backgroundColor: "rgba(94, 71, 210, 0.04)",
      },
    },
    "&.Mui-disabled": {
      color: "#e0e0e0",
      cursor: "not-allowed",
      "&:hover": {
        backgroundColor: "transparent",
      },
      "&.Mui-checked": {
        color: "#b3a8e8",
        "& .MuiSvgIcon-root": {
          color: "#b3a8e8",
        },
      },
    },
  };

  const variantStyles = variant === "active" ? activeStyles : inactiveStyles;

  return {
    ...baseStyles,
    ...variantStyles,
  };
});

// Основной компонент
