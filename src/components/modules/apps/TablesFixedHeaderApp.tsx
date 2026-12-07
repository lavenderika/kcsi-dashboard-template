"use client";

import {
  Box,
  IconButton,
  LinearProgress,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import { IconTrash } from "@tabler/icons-react";
import { KcsiChildCard, KcsiPageHeader } from "./KcsiChrome";

type ReviewTone = "Good" | "Excellent" | "Average" | "Poor";

type ProductRow = {
  id: number;
  title: string;
  tags: string;
  image: string;
  review: ReviewTone;
  sold: number;
  earnings: string;
};

const reviewColor: Record<ReviewTone, string> = {
  Good: "primary.main",
  Excellent: "#13DEB9",
  Average: "#FFAE1F",
  Poor: "#FA896B",
};

const rows: ProductRow[] = [
  {
    id: 1,
    title: "Is it good butterscotch ice-cream?",
    tags: "Ice-Cream, Milk, Powder",
    image: "/images/products/bproduct-1.jpg",
    review: "Good",
    sold: 65,
    earnings: "$546,000",
  },
  {
    id: 2,
    title: "Supreme fresh tomato available",
    tags: "Market, Mall",
    image: "/images/products/bproduct-2.jpg",
    review: "Excellent",
    sold: 98,
    earnings: "$780,000",
  },
  {
    id: 3,
    title: "Red color candy from Gucci",
    tags: "Chocolate, Yummy",
    image: "/images/products/bproduct-3.jpg",
    review: "Average",
    sold: 46,
    earnings: "$457,000",
  },
  {
    id: 4,
    title: "Stylish night lamp for night",
    tags: "Elecric, Wire, Current",
    image: "/images/products/bproduct-4.jpg",
    review: "Poor",
    sold: 23,
    earnings: "$125,000",
  },
  {
    id: 5,
    title: "Cute Soft Teddybear for kids",
    tags: "Toys, Soft, Gift",
    image: "/images/products/bproduct-5.jpg",
    review: "Good",
    sold: 72,
    earnings: "$312,000",
  },
  {
    id: 6,
    title: "MacBook Air Pro M2 edition",
    tags: "Laptop, Apple, Pro",
    image: "/images/products/bproduct-6.jpg",
    review: "Excellent",
    sold: 88,
    earnings: "$920,000",
  },
  {
    id: 7,
    title: "Gaming Console next gen",
    tags: "Games, Console, Fun",
    image: "/images/products/bproduct-7.jpg",
    review: "Average",
    sold: 54,
    earnings: "$410,000",
  },
  {
    id: 8,
    title: "Boat Headphone wireless",
    tags: "Audio, Wireless, Music",
    image: "/images/products/bproduct-8.jpg",
    review: "Good",
    sold: 67,
    earnings: "$198,000",
  },
  {
    id: 9,
    title: "Toy Dino for Fun playtime",
    tags: "Toys, Kids, Dino",
    image: "/images/products/bproduct-9.jpg",
    review: "Poor",
    sold: 18,
    earnings: "$86,000",
  },
  {
    id: 10,
    title: "Fresh organic green apples",
    tags: "Fruit, Organic, Fresh",
    image: "/images/products/bproduct-10.jpg",
    review: "Excellent",
    sold: 91,
    earnings: "$265,000",
  },
  {
    id: 11,
    title: "Premium leather office chair",
    tags: "Furniture, Office, Leather",
    image: "/images/products/bproduct-11.jpg",
    review: "Good",
    sold: 61,
    earnings: "$534,000",
  },
  {
    id: 12,
    title: "Smart fitness watch band",
    tags: "Wearable, Fitness, Watch",
    image: "/images/products/bproduct-12.jpg",
    review: "Average",
    sold: 49,
    earnings: "$173,000",
  },
];

const headCellSx = {
  fontWeight: 600,
  bgcolor: "grey.100",
  color: "text.primary",
  whiteSpace: "nowrap" as const,
};

export default function TablesFixedHeaderApp() {
  return (
    <Box>
      <KcsiPageHeader title="Fixed Header Table" />
      <KcsiChildCard title="Fixed Header Table">
        <TableContainer sx={{ maxHeight: 440 }}>
          <Table stickyHeader>
            <TableHead>
              <TableRow>
                <TableCell sx={headCellSx}>Products</TableCell>
                <TableCell sx={{ ...headCellSx, minWidth: 160 }}>Review</TableCell>
                <TableCell sx={headCellSx}>Earnings</TableCell>
                <TableCell sx={headCellSx} align="right">
                  Action
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {rows.map((row) => (
                <TableRow key={row.id} hover>
                  <TableCell>
                    <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
                      <Box
                        component="img"
                        src={row.image}
                        alt={row.title}
                        sx={{
                          width: 48,
                          height: 48,
                          borderRadius: 1.5,
                          objectFit: "cover",
                          flexShrink: 0,
                        }}
                      />
                      <Box>
                        <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                          {row.title}
                        </Typography>
                        <Typography variant="body2" color="textSecondary">
                          {row.tags}
                        </Typography>
                      </Box>
                    </Stack>
                  </TableCell>
                  <TableCell sx={{ minWidth: 160 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
                      {row.review}
                    </Typography>
                    <LinearProgress
                      variant="determinate"
                      value={row.sold}
                      sx={{
                        height: 6,
                        borderRadius: 3,
                        bgcolor: "grey.200",
                        mb: 0.5,
                        "& .MuiLinearProgress-bar": {
                          bgcolor: reviewColor[row.review],
                          borderRadius: 3,
                        },
                      }}
                    />
                    <Typography variant="caption" color="textSecondary">
                      {row.sold}% sold
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" color="textSecondary">
                      Earnings
                    </Typography>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                      {row.earnings}
                    </Typography>
                  </TableCell>
                  <TableCell align="right">
                    <IconButton size="small" aria-label="delete" color="inherit">
                      <IconTrash size={18} />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </KcsiChildCard>
    </Box>
  );
}
