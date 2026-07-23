import { StyledRadioButton, type RadioProps } from "./styledRadioButton";

export const RadioButton = ({ variant = "inactive", ...props }: RadioProps) => {
  return <StyledRadioButton variant={variant} {...props} />;
};
