import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  IconButton,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { DangerIcon, SuccessIcon, WarningIcon, InfoIcon } from "../icons";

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
  defaultClose: "#f7f5ff",
  danger: "#a82525",
  dangerClose: "#ffe8e8",
  success: "#21725e",
  successClose: "#e7faf5",
  warning: "#e0ce2c",
  warningClose: "#fefadc",
  info: "#0023dd",
  infoClose: "#ebeeff",
};

const icons = {
  info: <InfoIcon />,
  danger: <DangerIcon />,
  success: <SuccessIcon />,
  warning: <WarningIcon />,
  default: "",
};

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
  const cancelColor = colors[`${variant}Close` as keyof typeof colors];
  const icon = icons[variant];

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle
        sx={{
          color: "#0a0a0a",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontWeight: "500",
          fontSize: "20px",
          lineHeight: "140%",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span style={{ color: confirmColor, display: "flex" }}>{icon}</span>
          {title}
        </div>
        <IconButton
          sx={{
            color: "#0a0a0a",
          }}
          onClick={onClose}
          size="small"
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent
        sx={{
          color: "#424242",
          fontWeight: "400",
          fontSize: "16px",
          lineHeight: "150%",
        }}
      >
        {children}
      </DialogContent>
      <DialogActions>
        <Button
          onClick={onConfirm}
          variant="contained"
          sx={{
            backgroundColor: confirmColor,
            "&:hover": { backgroundColor: confirmColor, opacity: 0.8 },
            borderRadius: "4px",
            padding: "8px 16px",
            width: "67px",
            height: "36px",
            textTransform: "none",
            fontWeight: 500,
            fontSize: "14px",
            lineHeight: "143%",
            textAlign: "center",
          }}
        >
          {confirmText}
        </Button>
        <Button
          onClick={onClose}
          sx={{
            borderRadius: "4px",
            padding: "8px 16px",
            width: "79px",
            height: "36px",
            background: cancelColor,
            color: confirmColor,
            textTransform: "none",
            fontWeight: 500,
            fontSize: "14px",
            lineHeight: "143%",
            textAlign: "center",
          }}
        >
          {cancelText}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default Modal;
