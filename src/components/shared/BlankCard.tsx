import React from "react";
import { Card, SxProps, Theme } from "@mui/material";

type Props = {
  className?: string;
  children: React.ReactNode;
  sx?: SxProps<Theme>;
};

const BlankCard = ({ children, className, sx }: Props) => {
  return (
    <Card
      sx={[{ p: 0, position: "relative", borderRadius: "18px", border: "none" }, ...(sx ? (Array.isArray(sx) ? sx : [sx]) : [])]}
      className={className}
      elevation={9}
      variant={undefined}
    >
      {children}
    </Card>
  );
};

export default BlankCard;
