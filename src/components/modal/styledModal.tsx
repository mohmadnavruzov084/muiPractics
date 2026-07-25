// ============ STYLED COMPONENTS ============

import { Button, DialogContent, DialogTitle } from "@mui/material";
import styled from "styled-components";

export const StyledDialogTitle = styled(DialogTitle)({
  color: "#0a0a0a",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  fontWeight: "500",
  fontSize: "20px",
  lineHeight: "140%",
});

export const StyledDialogContent = styled(DialogContent)({
  color: "#424242",
  fontWeight: "400",
  fontSize: "16px",
  lineHeight: "150%",
});

// Стилизованный Confirm Button с динамическим цветом
export const ConfirmButton = styled(Button)<{ confirmcolor?: string }>(
  ({ confirmcolor }) => ({
    backgroundColor: confirmcolor,
    borderRadius: "4px",
    padding: "8px 16px",
    width: "67px",
    height: "36px",
    textTransform: "none",
    fontWeight: 500,
    fontSize: "14px",
    lineHeight: "143%",
    textAlign: "center",
    "&:hover": {
      backgroundColor: confirmcolor,
      opacity: 0.8,
    },
  }),
);

// Стилизованный Cancel Button с динамическими цветами
export const CancelButton = styled(Button)<{
  cancelcolor?: string;
  confirmcolor?: string;
}>(({ cancelcolor, confirmcolor }) => ({
  borderRadius: "4px",
  padding: "8px 16px",
  width: "79px",
  height: "36px",
  background: cancelcolor,
  color: confirmcolor,
  textTransform: "none",
  fontWeight: 500,
  fontSize: "14px",
  lineHeight: "143%",
  textAlign: "center",
  "&:hover": {
    background: cancelcolor,
    opacity: 0.8,
  },
}));

// Стилизованный контейнер для заголовка
export const TitleContainer = styled("div")({
  display: "flex",
  alignItems: "center",
  gap: "8px",
});

export const IconWrapper = styled("span")<{ color?: string }>(({ color }) => ({
  color: color,
  display: "flex",
  alignItems: "center",
}));
