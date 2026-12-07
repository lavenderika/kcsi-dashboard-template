"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Avatar,
  Box,
  Button,
  ButtonGroup,
  Card,
  CardContent,
  Grid,
  IconButton,
  Radio,
  Stack,
  Step,
  StepLabel,
  Stepper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import {
  IconArrowBack,
  IconDeviceMobile,
  IconMinus,
  IconPlus,
  IconTrash,
} from "@tabler/icons-react";
import BlankCard from "@/components/shared/BlankCard";
import { PRODUCTS, type Product } from "./ecommerceData";

type CartItem = Product & { qty: number };

type Address = {
  id: number;
  name: string;
  address: string;
  mobile: string;
};

const STEPS = ["Cart", "Billing & address", "Payment"] as const;

const ADDRESSES: Address[] = [
  {
    id: 1,
    name: "Johnathan Doe",
    address: "E601 Vrundavan Heights, godrej garden city - 382481",
    mobile: "9999501050",
  },
  {
    id: 2,
    name: "ParleG Doe",
    address: "D201 Galexy Heights, godrej garden city - 382481",
    mobile: "9999501050",
  },
  {
    id: 3,
    name: "Guddu Bhaiya",
    address: "Mumbai khao gali, Behind shukan, godrej garden city - 382481",
    mobile: "9999501050",
  },
];

const DELIVERY_OPTIONS = [
  { id: 1, title: "Free delivery", description: "Delivered on Firday, May 10" },
  { id: 2, title: "Fast delivery ($2,00)", description: "Delivered on Wednesday, May 8" },
];

const PAYMENT_OPTIONS = [
  {
    value: "paypal",
    title: "Pay with Paypal",
    description: "You will be redirected to PayPal website to complete your purchase securely.",
    icon: "/images/payment/paypal.svg",
  },
  {
    value: "credit_card",
    title: "Credit / Debit Card",
    description: "We support Mastercard, Visa, Discover and Stripe.",
    icon: "/images/payment/mastercard.svg",
  },
  {
    value: "cash",
    title: "Cash on Delivery",
    description: "Pay with cash when your order is delivered.",
    icon: "",
  },
];

function seedCart(): CartItem[] {
  const first = PRODUCTS.find((p) => p.id === 10) ?? PRODUCTS[0];
  return [{ ...first, qty: 1 }];
}

function money(value: number) {
  return `$ ${value}`;
}

function OrderSummary({ total, discount }: { total: number; discount: number }) {
  const labelSx = {
    m: 0,
    fontSize: "1rem",
    lineHeight: 1.5,
    fontWeight: 400,
  };
  const valueSx = {
    m: 0,
    fontSize: "1rem",
    lineHeight: 1.5,
    fontWeight: 600,
  };
  const rowSx = {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    minHeight: 24,
  } as const;

  return (
    <Box sx={{ my: 3 }}>
      <Card variant="outlined" sx={{ borderRadius: "18px" }}>
        <Box sx={{ p: 2 }}>
          <Typography
            component="div"
            variant="h5"
            sx={{ m: 0, mb: 3, fontSize: "1.125rem", lineHeight: 1.5, fontWeight: 600 }}
          >
            Order Summary
          </Typography>
          <Box sx={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <Box sx={rowSx}>
              <Typography component="div" sx={labelSx}>
                Sub Total
              </Typography>
              <Typography component="div" sx={valueSx}>
                {money(total)}
              </Typography>
            </Box>
            <Box sx={rowSx}>
              <Typography component="div" sx={labelSx}>
                Discount 5%
              </Typography>
              <Typography component="div" sx={{ ...valueSx, color: "error.main" }}>
                -$ {discount}
              </Typography>
            </Box>
            <Box sx={rowSx}>
              <Typography component="div" sx={labelSx}>
                Shipping
              </Typography>
              <Typography component="div" sx={valueSx}>
                Free
              </Typography>
            </Box>
            <Box sx={rowSx}>
              <Typography component="div" sx={valueSx}>
                Total
              </Typography>
              <Typography component="div" sx={{ ...valueSx, color: "success.main" }}>
                {money(total - discount)}
              </Typography>
            </Box>
          </Box>
        </Box>
      </Card>
    </Box>
  );
}

function CartItems({
  items,
  onIncrement,
  onDecrement,
  onRemove,
}: {
  items: CartItem[];
  onIncrement: (id: number) => void;
  onDecrement: (id: number) => void;
  onRemove: (id: number) => void;
}) {
  if (items.length === 0) {
    return (
      <Box sx={{ textAlign: "center", mb: 3 }}>
        <Box
          component="img"
          src="/images/products/empty-shopping-cart.svg"
          alt="cart"
          sx={{ width: 200, maxWidth: "100%", mb: 1 }}
        />
        <Typography variant="h5" sx={{ mb: 2 }}>
          Cart is Empty
        </Typography>
        <Button component={Link} href="/apps/ecommerce/shop" variant="contained">
          Go back to Shopping
        </Button>
      </Box>
    );
  }

  return (
    <TableContainer sx={{ minWidth: 350 }}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Product</TableCell>
            <TableCell align="left">Quantity</TableCell>
            <TableCell align="right">Price</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {items.map((item) => (
            <TableRow key={item.id}>
              <TableCell>
                <Stack direction="row" sx={{ alignItems: "center", gap: 2 }}>
                  <Avatar
                    src={item.image}
                    alt={item.title}
                    variant="rounded"
                    sx={{ borderRadius: "10px", height: 80, width: 90 }}
                  />
                  <Box>
                    <Typography variant="h6">{item.title}</Typography>
                    <Typography color="textSecondary" variant="body1">
                      {item.category.toLowerCase()}
                    </Typography>
                    <IconButton size="small" color="error" onClick={() => onRemove(item.id)}>
                      <IconTrash size="1rem" />
                    </IconButton>
                  </Box>
                </Stack>
              </TableCell>
              <TableCell>
                <ButtonGroup size="small" color="success" aria-label="small button group">
                  <Button onClick={() => onDecrement(item.id)} disabled={item.qty < 2}>
                    <IconMinus stroke={1.5} size="0.8rem" />
                  </Button>
                  <Button>{item.qty}</Button>
                  <Button onClick={() => onIncrement(item.id)}>
                    <IconPlus stroke={1.5} size="0.8rem" />
                  </Button>
                </ButtonGroup>
              </TableCell>
              <TableCell align="right">
                <Typography variant="h6">{money(item.price * item.qty)}</Typography>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

function BillingAddress({ onDeliver }: { onDeliver: () => void }) {
  return (
    <Grid container spacing={3} sx={{ mt: 1, mb: 3 }}>
      {ADDRESSES.map((addr) => (
        <Grid key={addr.id} size={{ lg: 4, xs: 12 }}>
          <Card variant="outlined" sx={{ p: 3, borderRadius: "18px" }}>
            <Typography variant="h6" sx={{ mb: 2 }}>
              {addr.name}
            </Typography>
            <Typography variant="body2" gutterBottom>
              {addr.address}
            </Typography>
            <Typography
              variant="h6"
              sx={{ my: 3, display: "flex", alignItems: "center", gap: 1 }}
            >
              <IconDeviceMobile size={20} /> {addr.mobile}
            </Typography>
            <Button variant="outlined" onClick={onDeliver}>
              Deliver To this address
            </Button>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}

function PaymentStep() {
  const [delivery, setDelivery] = useState("Free delivery");
  const [payment, setPayment] = useState("paypal");

  return (
    <>
      <Card variant="outlined" sx={{ p: 3, mt: 4, borderRadius: "18px" }}>
        <Typography variant="h6">Delivery Option</Typography>
        <Grid container spacing={3} sx={{ mt: 1 }}>
          {DELIVERY_OPTIONS.map((option) => (
            <Grid key={option.id} size={{ lg: 6, xs: 12 }}>
              <Card
                variant="outlined"
                sx={{
                  p: 2,
                  borderRadius: "18px",
                  borderColor: delivery === option.title ? "primary.main" : undefined,
                  bgcolor: delivery === option.title ? "primary.light" : undefined,
                }}
              >
                <Stack direction="row" sx={{ alignItems: "center", gap: 1 }}>
                  <Radio
                    checked={delivery === option.title}
                    onChange={(e) => setDelivery(e.target.value)}
                    value={option.title}
                    name="delivery-options"
                    inputProps={{ "aria-label": option.title }}
                  />
                  <Box>
                    <Typography variant="h6">{option.title}</Typography>
                    <Typography variant="subtitle2">{option.description}</Typography>
                  </Box>
                </Stack>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Card>

      <Card variant="outlined" sx={{ p: 3, mt: 4, borderRadius: "18px" }}>
        <Typography variant="h6">Payment Option</Typography>
        <Grid container spacing={3} sx={{ alignItems: "center" }}>
          <Grid size={{ lg: 8, xs: 12 }}>
            <Grid container spacing={3} sx={{ mt: 2 }}>
              {PAYMENT_OPTIONS.map((option) => (
                <Grid key={option.value} size={{ lg: 12, xs: 12 }}>
                  <Card
                    variant="outlined"
                    sx={{
                      p: 2,
                      borderRadius: "18px",
                      borderColor: payment === option.value ? "primary.main" : undefined,
                      bgcolor: payment === option.value ? "primary.light" : undefined,
                    }}
                  >
                    <Stack direction="row" sx={{ alignItems: "center", gap: 1 }}>
                      <Radio
                        checked={payment === option.value}
                        onChange={(e) => setPayment(e.target.value)}
                        value={option.value}
                        name="payment-options"
                        inputProps={{ "aria-label": option.title }}
                      />
                      <Box sx={{ flex: 1 }}>
                        <Typography variant="h6">{option.title}</Typography>
                        <Typography variant="subtitle2">{option.description}</Typography>
                      </Box>
                      {option.icon ? (
                        <Box
                          component="img"
                          src={option.icon}
                          alt={option.title}
                          sx={{ width: 36, height: 24, objectFit: "contain" }}
                        />
                      ) : null}
                    </Stack>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Grid>
          <Grid size={{ lg: 4, xs: 12 }}>
            <Box sx={{ textAlign: "center" }}>
              <Box
                component="img"
                src="/images/payment/payment.svg"
                alt="payment"
                sx={{ width: "100%", maxWidth: 220 }}
              />
            </Box>
          </Grid>
        </Grid>
      </Card>
    </>
  );
}

function ThankYouStep() {
  return (
    <Box sx={{ my: 3 }}>
      <Box sx={{ textAlign: "center", p: 3 }}>
        <Typography variant="h5">Thank you for your purchase!</Typography>
        <Typography variant="h6" color="primary" sx={{ mt: 1, mb: 4 }}>
          Your order id: 3fa7-69e1-79b4-dbe0d35f5f5d
        </Typography>
        <Box
          component="img"
          src="/images/payment/payment-complete.gif"
          alt="payment"
          sx={{ width: 300, maxWidth: "100%" }}
        />
        <br />
        <br />
        <Typography variant="body2">
          We will send you a notification <br />
          within 2 days when it ships.
        </Typography>
      </Box>
    </Box>
  );
}

export default function CheckoutApp() {
  const [cartItems, setCartItems] = useState<CartItem[]>(() => seedCart());
  const [activeStep, setActiveStep] = useState(0);

  const subTotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price * item.qty, 0),
    [cartItems],
  );
  const discount = Math.round(subTotal * 0.05);

  const increment = (id: number) => {
    setCartItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, qty: item.qty + 1 } : item)),
    );
  };

  const decrement = (id: number) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id && item.qty > 1 ? { ...item, qty: item.qty - 1 } : item,
      ),
    );
  };

  const remove = (id: number) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const next = () => setActiveStep((step) => step + 1);
  const back = () => setActiveStep((step) => step - 1);
  const reset = () => setActiveStep(0);

  return (
    <BlankCard
      sx={{
        border: "1px solid",
        borderColor: "divider",
        boxShadow: "none",
      }}
    >
      <CardContent sx={{ p: "30px", "&:last-child": { pb: "30px" } }}>
        <Box sx={{ width: "100%" }}>
          <Box sx={{ p: 3 }}>
            <Stepper activeStep={activeStep} alternativeLabel>
              {STEPS.map((label) => (
                <Step key={label}>
                  <StepLabel>{label}</StepLabel>
                </Step>
              ))}
            </Stepper>
          </Box>

          {activeStep === STEPS.length ? (
            <>
              <ThankYouStep />
              <Box sx={{ display: "flex", flexDirection: "row", pt: 2, gap: 3 }}>
                <Button
                  variant="contained"
                  color="success"
                  component={Link}
                  href="/apps/ecommerce/shop"
                >
                  Continue Shopping
                </Button>
                <Box sx={{ flex: "1 1 auto" }} />
                <Button variant="contained">Download Receipt</Button>
                <Button onClick={reset}>Reset</Button>
              </Box>
            </>
          ) : (
            <Box>
              {activeStep === 0 && (
                <>
                  <Box sx={{ my: 3 }}>
                    <CartItems
                      items={cartItems}
                      onIncrement={increment}
                      onDecrement={decrement}
                      onRemove={remove}
                    />
                  </Box>
                  {cartItems.length > 0 ? (
                    <>
                      <OrderSummary total={subTotal} discount={discount} />
                      <Stack direction="row" sx={{ justifyContent: "space-between" }}>
                        <Button color="inherit" disabled={activeStep === 0} onClick={back}>
                          Back
                        </Button>
                        <Button variant="contained" onClick={next}>
                          Checkout
                        </Button>
                      </Stack>
                    </>
                  ) : null}
                </>
              )}

              {activeStep === 1 && (
                <>
                  <BillingAddress onDeliver={next} />
                  <OrderSummary total={subTotal} discount={discount} />
                  <Stack direction="row" sx={{ justifyContent: "space-between" }}>
                    <Button color="inherit" disabled={activeStep !== 1} onClick={back}>
                      Back
                    </Button>
                    <Button disabled color="inherit" variant="outlined">
                      Select Address to go next
                    </Button>
                  </Stack>
                </>
              )}

              {activeStep === 2 && (
                <>
                  <PaymentStep />
                  <OrderSummary total={subTotal} discount={discount} />
                  <Stack direction="row" sx={{ justifyContent: "space-between" }}>
                    <Button color="inherit" disabled={activeStep === 0} onClick={back}>
                      <IconArrowBack size={18} style={{ marginRight: 4 }} /> Back
                    </Button>
                    <Button onClick={next} size="large" variant="contained">
                      Complete an Order
                    </Button>
                  </Stack>
                </>
              )}
            </Box>
          )}
        </Box>
      </CardContent>
    </BlankCard>
  );
}
