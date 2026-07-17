import { styled } from "@mui/material/styles";
import { Button as MuiButton } from "@mui/material";

export type ButtonVariant = "primary" | "outline" | "text" | "secondary";

interface StyledButtonProps {
  buttonVariant?: ButtonVariant;
}

export const StyledButton = styled(MuiButton, {
  shouldForwardProp: (prop) => prop !== "buttonVariant",
})<StyledButtonProps>(({ buttonVariant = "primary" }) => {
  const baseStyles = {
    borderRadius: "4px",
    padding: "8px 16px",
    width: "77px",
    height: "36px",
  };
  const variants: Record<ButtonVariant, any> = {
    primary: {
      background: "#5e47d2",
      textTransform: "none",
      color: "#fff",
      ":hover": { background: "#694df9" },
      ":active": { background: "#220f80", transform: "scale(1)" },
      ":focus": {
        border: "2px solid #e2dcff",
        borderRadius: "4px",
        transform: "scale(1)",
      },
    },
    outline: {
      background: "#f7f5ff",
      textTransform: "none",
      color: "#5e47d2",
      border: "1px solid #bcb0f5",
      ":hover": { color: "#694df9", border: "1px solid #694df9" },
      ":active": {
        color: "#220f80",
        transform: "scale(1)",
        border: "1px solid #220f80",
      },
      ":focus": {
        border: "2px solid #e2dcff",
        borderRadius: "4px",
        transform: "scale(1)",
      },
      ":disabled": {
        background: "#f5f5f5",
        color: "#c2c2c2",
        border: "1px solid #e0e0e0",
        cursor: "not-allowed",
        pointerEvents: "none",
      },
    },
    text: {
      background: "transparent",
      textTransform: "none",
      color: "#5e47d2",

      ":hover": { color: "#694df9" },
      ":active": {
        color: "#220f80",
        transform: "scale(1)",
      },
      ":focus": {
        transform: "scale(1)",
        border: "2px solid #e2dcff",
        color: "#5e47d2",
      },
      ":disabled": {
        color: "#c2c2c2",
        cursor: "not-allowed",
        pointerEvents: "none",
      },
    },
    secondary: {
      background: "#f7f5ff",
      textTransform: "none",
      color: "#5e47d2",
      ":hover": { color: "#694df9" },
      ":active": { color: "#220f80", transform: "scale(1)" },
      ":focus": {
        border: "2px solid #e2dcff",
        borderRadius: "4px",
        transform: "scale(1)",
      },
      ":disabled": {
        background: "#f5f5f5",
        color: "#c2c2c2",
        textTransform: "none",
        cursor: "not-allowed",
      },
    },
  };

  const selectedVarant = variants[buttonVariant] || variants.primary;

  return {
    ...baseStyles,
    ...selectedVarant,
  };
});
