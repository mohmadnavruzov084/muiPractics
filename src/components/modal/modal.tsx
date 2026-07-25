import { Dialog, DialogActions, IconButton } from "@mui/material";
import { styled } from "@mui/material/styles";
import CloseIcon from "@mui/icons-material/Close";
import Warning from "../../svg/warning.svg?react";
import Info from "../../svg/info.svg?react";
import Success from "../../svg/success.svg?react";
import Danger from "../../svg/danger.svg?react";
import {
  CancelButton,
  ConfirmButton,
  IconWrapper,
  StyledDialogContent,
  StyledDialogTitle,
  TitleContainer,
} from "./styledModal";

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

const StyledDialogActions = styled(DialogActions)({
  padding: "16px 24px",
});

const StyledIconButton = styled(IconButton)({
  color: "#0a0a0a",
});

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
  const cancel = cancelColors[`${variant}Close` as keyof typeof cancelColors];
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
          cancelcolor={cancel}
          confirmcolor={confirmColor}
        >
          {cancelText}
        </CancelButton>
      </StyledDialogActions>
    </Dialog>
  );
};

export default Modal;
