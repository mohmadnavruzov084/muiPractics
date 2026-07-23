import { StyledCheckbox, type StyledCheckboxProps } from "./styledCheckbox";

export const Checkbox = ({
  variant = "inactive",
  ...props
}: StyledCheckboxProps) => {
  return <StyledCheckbox variant={variant} {...props} />;
};
