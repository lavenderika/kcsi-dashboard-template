"use client";

import { Badge, IconButton } from "@mui/material";
import { IconShoppingBag } from "@tabler/icons-react";
import { useLocale } from "@/app/context/LocaleContext";

const Cart = () => {
  const { t } = useLocale();

  return (
    <IconButton
      color="inherit"
      aria-label={t("header.cart")}
      title={t("header.cart")}
      sx={{
        width: 40,
        height: 40,
        color: "text.secondary",
      }}
    >
      <Badge variant="dot" color="primary" overlap="circular">
        <IconShoppingBag size={22} stroke={1.5} />
      </Badge>
    </IconButton>
  );
};

export default Cart;
