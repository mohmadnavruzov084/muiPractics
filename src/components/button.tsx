import { StyledButton } from "./styledButton";
import type { ButtonProps as MuiButtonProps } from "@mui/material";
export type ButtonVariant = "primary" | "outline" | "text" | "secondary";

export interface ButtonProps extends Omit<MuiButtonProps, "variant"> {
  buttonVariant?: ButtonVariant;
  children?: React.ReactNode;
}
export const Button = ({
  buttonVariant = "primary",
  children,
  ...props
}: ButtonProps) => {
  return (
    <StyledButton buttonVariant={buttonVariant} {...props}>
      {children}
    </StyledButton>
  );
};
