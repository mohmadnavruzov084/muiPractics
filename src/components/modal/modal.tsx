import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  IconButton,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import CloseIcon from "@mui/icons-material/Close";

import Warning from "../../svg/warning.svg?react";
import Info from "../../svg/info.svg?react";
import Success from "../../svg/success.svg?react";
import Danger from "../../svg/danger.svg?react";

type ModalVariant = "default" | "danger" | "success" | "warning" | "info";

interface ModalProps {
  variant?: ModalVariant;
  open: boolean;
  onClose: () => void;
  onConfirm?: () => void;
  title?: string;
  children?: React.ReactNode;
  confirmText?: string;
  cancelText?: string;
}

const colors = {
  default: "#5e47d2",
  danger: "#a82525",
  success: "#21725e",
  warning: "#e0ce2c",
  info: "#0023dd",
};

const cancelColors = {
  defaultClose: "#f7f5ff",
  dangerClose: "#ffe8e8",
  successClose: "#e7faf5",
  warningClose: "#fefadc",
  infoClose: "#ebeeff",
};

const icons = {
  info: <Info />,
  danger: <Danger />,
  success: <Success />,
  warning: <Warning />,
  default: "",
};

// ============ STYLED COMPONENTS ============

const StyledDialogTitle = styled(DialogTitle)({
  color: "#0a0a0a",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  fontWeight: "500",
  fontSize: "20px",
  lineHeight: "140%",
});

const StyledDialogContent = styled(DialogContent)({
  color: "#424242",
  fontWeight: "400",
  fontSize: "16px",
  lineHeight: "150%",
});

const StyledDialogActions = styled(DialogActions)({
  padding: "16px 24px",
});

const StyledIconButton = styled(IconButton)({
  color: "#0a0a0a",
});

// Стилизованный Confirm Button с динамическим цветом
const ConfirmButton = styled(Button)<{ confirmcolor?: string }>(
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
const CancelButton = styled(Button)<{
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
const TitleContainer = styled("div")({
  display: "flex",
  alignItems: "center",
  gap: "8px",
});

const IconWrapper = styled("span")<{ color?: string }>(({ color }) => ({
  color: color,
  display: "flex",
  alignItems: "center",
}));

// ============ КОМПОНЕНТ ============

export const Modal = ({
  variant = "default",
  open,
  onClose,
  onConfirm,
  title,
  children,
  confirmText = "Okay",
  cancelText = "Cancel",
}: ModalProps) => {
  const confirmColor = colors[variant];
  const cancelColor =
    cancelColors[`${variant}Close` as keyof typeof cancelColors];
  const icon = icons[variant];

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <StyledDialogTitle>
        <TitleContainer>
          <IconWrapper color={confirmColor}>{icon}</IconWrapper>
          {title}
        </TitleContainer>
        <StyledIconButton onClick={onClose} size="small">
          <CloseIcon />
        </StyledIconButton>
      </StyledDialogTitle>

      <StyledDialogContent>{children}</StyledDialogContent>

      <StyledDialogActions>
        <ConfirmButton
          onClick={onConfirm}
          variant="contained"
          confirmcolor={confirmColor}
        >
          {confirmText}
        </ConfirmButton>
        <CancelButton
          onClick={onClose}
          cancelcolor={cancelColor}
          confirmcolor={confirmColor}
        >
          {cancelText}
        </CancelButton>
      </StyledDialogActions>
    </Dialog>
  );
};

export default Modal;
