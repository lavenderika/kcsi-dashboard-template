"use client";

import { useState } from "react";
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Checkbox,
  Chip,
  Divider,
  FormControlLabel,
  Grid,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  MenuItem,
  Rating,
  Stack,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import {
  IconCheck,
  IconTrash,
} from "@tabler/icons-react";
import BlankCard from "@/components/shared/BlankCard";
import DashboardCard from "@/components/shared/DashboardCard";
import CustomTextField from "@/components/forms/theme-elements/CustomTextField";

export function InvoiceApp({ title }: { title: string }) {
  const rows = [
    { id: "INV-001", customer: "James Johnson", amount: "$350", status: "Paid", date: "Apr 14, 2026" },
    { id: "INV-002", customer: "Maria Santos", amount: "$120", status: "Pending", date: "Apr 12, 2026" },
    { id: "INV-003", customer: "Alex Rivera", amount: "$890", status: "Paid", date: "Apr 09, 2026" },
  ];
  if (title.toLowerCase().includes("create") || title.toLowerCase().includes("edit")) {
    return (
      <DashboardCard title={title}>
        <Grid container spacing={3}>
          {["Customer", "Invoice Date", "Due Date", "Amount", "Notes"].map((label) => (
            <Grid key={label} size={{ xs: 12, md: label === "Notes" ? 12 : 6 }}>
              <Typography variant="subtitle2" fontWeight={600} sx={{ mb: 1 }}>{label}</Typography>
              <CustomTextField fullWidth multiline={label === "Notes"} rows={label === "Notes" ? 3 : 1} />
            </Grid>
          ))}
          <Grid size={12}><Button variant="contained">Save Invoice</Button></Grid>
        </Grid>
      </DashboardCard>
    );
  }
  if (title.toLowerCase().includes("detail")) {
    const r = rows[0];
    return (
      <DashboardCard title={`Invoice ${r.id}`}>
        <Stack spacing={1.5}>
          <Typography>Customer: <b>{r.customer}</b></Typography>
          <Typography>Amount: <b>{r.amount}</b></Typography>
          <Typography>Status: <Chip size="small" color="success" label={r.status} /></Typography>
          <Typography>Date: {r.date}</Typography>
          <Button variant="contained" sx={{ alignSelf: "flex-start" }}>Download PDF</Button>
        </Stack>
      </DashboardCard>
    );
  }
  return (
    <DashboardCard title="Invoice List">
      <Table>
        <TableHead>
          <TableRow>
            {["Id", "Customer", "Amount", "Status", "Date"].map((h) => (
              <TableCell key={h}><Typography fontWeight={700}>{h}</Typography></TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((r) => (
            <TableRow key={r.id} hover>
              <TableCell>{r.id}</TableCell>
              <TableCell>{r.customer}</TableCell>
              <TableCell>{r.amount}</TableCell>
              <TableCell><Chip size="small" label={r.status} color={r.status === "Paid" ? "success" : "warning"} /></TableCell>
              <TableCell>{r.date}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </DashboardCard>
  );
}

export function BlogApp({ title }: { title: string }) {
  const posts = [
    { title: "KCSI Template tips", date: "Apr 14, 2026", img: "/images/products/product-1.jpg" },
    { title: "Building CRM dashboards", date: "Apr 11, 2026", img: "/images/products/product-2.jpg" },
    { title: "Dark mode patterns", date: "Apr 08, 2026", img: "/images/products/product-3.jpg" },
  ];
  if (title.toLowerCase().includes("detail")) {
    const p = posts[0];
    return (
      <DashboardCard>
        <Box component="img" src={p.img} alt="" sx={{ width: "100%", height: 280, objectFit: "cover", borderRadius: "8px", mb: 2 }} />
        <Typography variant="h4" fontWeight={700} sx={{ mb: 1 }}>{p.title}</Typography>
        <Typography color="textSecondary" sx={{ mb: 2 }}>{p.date}</Typography>
        <Typography>
          Full blog detail layout inspired by KCSI — use this module for KCSI content publishing previews.
        </Typography>
      </DashboardCard>
    );
  }
  return (
    <Grid container spacing={3}>
      {posts.map((p) => (
        <Grid key={p.title} size={{ xs: 12, md: 4 }}>
          <BlankCard>
            <Box component="img" src={p.img} alt="" sx={{ width: "100%", height: 180, objectFit: "cover" }} />
            <Box sx={{ p: 2 }}>
              <Typography fontWeight={700} sx={{ mb: 0.5 }}>{p.title}</Typography>
              <Typography variant="caption" color="textSecondary">{p.date}</Typography>
            </Box>
          </BlankCard>
        </Grid>
      ))}
    </Grid>
  );
}

export function ProfileApp({ title }: { title: string }) {
  return (
    <Grid container spacing={3}>
      <Grid size={12}>
        <BlankCard>
          <Box
            sx={{
              height: 140,
              background: (t) =>
                `linear-gradient(135deg, ${t.palette.primary.main}, ${t.palette.info.main})`,
            }}
          />
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ p: 3, mt: -6, alignItems: "center" }}>
            <Avatar src="https://api.dicebear.com/9.x/avataaars/svg?seed=Alya" sx={{ width: 96, height: 96, border: "4px solid", borderColor: "background.paper" }} />
            <Box sx={{ flex: 1 }}>
              <Typography variant="h4" fontWeight={700}>Alya Putri</Typography>
              <Typography color="textSecondary">Finance Lead · {title}</Typography>
            </Box>
            <Button variant="contained">Follow</Button>
          </Stack>
        </BlankCard>
      </Grid>
      <Grid size={{ xs: 12, md: 4 }}>
        <DashboardCard title="About">
          <Stack spacing={1.5}>
            <Typography>Email: alya@kcsi.local</Typography>
            <Typography>Location: Jakarta</Typography>
            <Typography>Joined: Jan 2024</Typography>
          </Stack>
        </DashboardCard>
      </Grid>
      <Grid size={{ xs: 12, md: 8 }}>
        <DashboardCard title="Activity">
          <Stack spacing={2}>
            {["Updated invoice module", "Reviewed contacts list", "Published blog draft"].map((a) => (
              <Stack key={a} direction="row" spacing={1} sx={{ alignItems: "center" }}>
                <IconCheck size={16} />
                <Typography>{a}</Typography>
              </Stack>
            ))}
          </Stack>
        </DashboardCard>
      </Grid>
    </Grid>
  );
}

export function FormsApp({ title }: { title: string }) {
  const key = title.toLowerCase();
  const [step, setStep] = useState(0);
  const [slider, setSlider] = useState(40);

  if (key.includes("wizard")) {
    return (
      <DashboardCard title={title}>
        <Stack spacing={3}>
          <Stack direction="row" spacing={1}>
            {["Account", "Profile", "Finish"].map((s, i) => (
              <Chip key={s} label={`${i + 1}. ${s}`} color={i === step ? "primary" : "default"} />
            ))}
          </Stack>
          {step === 0 && (
            <Grid container spacing={2}>
              <Grid size={{ xs: 12, md: 6 }}><CustomTextField fullWidth label="Email" /></Grid>
              <Grid size={{ xs: 12, md: 6 }}><CustomTextField fullWidth type="password" label="Password" /></Grid>
            </Grid>
          )}
          {step === 1 && (
            <Grid container spacing={2}>
              <Grid size={{ xs: 12, md: 6 }}><CustomTextField fullWidth label="Full Name" /></Grid>
              <Grid size={{ xs: 12, md: 6 }}><CustomTextField fullWidth label="Phone" /></Grid>
            </Grid>
          )}
          {step === 2 && <Typography>Setup complete. Ready to save.</Typography>}
          <Stack direction="row" spacing={1}>
            <Button disabled={step === 0} onClick={() => setStep((s) => s - 1)}>Back</Button>
            <Button variant="contained" onClick={() => setStep((s) => Math.min(2, s + 1))}>
              {step === 2 ? "Finish" : "Next"}
            </Button>
          </Stack>
        </Stack>
      </DashboardCard>
    );
  }

  if (key.includes("tiptap") || key.includes("editor")) {
    return (
      <DashboardCard title={title}>
        <CustomTextField
          fullWidth
          multiline
          minRows={10}
          defaultValue={"# KCSI Editor\n\nWrite rich content here for KCSI Template docs and announcements."}
        />
        <Button variant="contained" sx={{ mt: 2 }}>Publish</Button>
      </DashboardCard>
    );
  }

  if (key.includes("validation")) {
    return (
      <DashboardCard title={title}>
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 6 }}>
            <CustomTextField fullWidth required label="Email" error helperText="Email is required" />
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <CustomTextField fullWidth required label="Password" type="password" error helperText="Min 8 characters" />
          </Grid>
          <Grid size={12}>
            <Button variant="contained">Validate</Button>
          </Grid>
        </Grid>
      </DashboardCard>
    );
  }

  return (
    <DashboardCard title={title}>
      <Grid container spacing={3}>
        {key.includes("button") ? null : (
          <>
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography variant="subtitle2" fontWeight={600} sx={{ mb: 1 }}>Full Name</Typography>
              <CustomTextField fullWidth placeholder="John Doe" />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography variant="subtitle2" fontWeight={600} sx={{ mb: 1 }}>Email</Typography>
              <CustomTextField fullWidth placeholder="john@kcsi.local" />
            </Grid>
          </>
        )}
        {key.includes("button") && (
          <Grid size={12}>
            <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: "wrap" }}>
              <Button variant="contained">Contained</Button>
              <Button variant="outlined">Outlined</Button>
              <Button variant="text">Text</Button>
              <Button variant="contained" color="secondary">Secondary</Button>
              <Button variant="contained" color="error">Error</Button>
            </Stack>
          </Grid>
        )}
        {key.includes("checkbox") && (
          <Grid size={12}>
            <FormControlLabel control={<Checkbox defaultChecked />} label="Check me" />
            <FormControlLabel control={<Checkbox />} label="Optional" />
          </Grid>
        )}
        {key.includes("switch") && (
          <Grid size={12}>
            <FormControlLabel control={<Switch defaultChecked />} label="Enable notifications" />
          </Grid>
        )}
        {(key.includes("radio") || key.includes("autocomplete")) && (
          <Grid size={12}>
            <CustomTextField select fullWidth defaultValue="Jakarta" label={key.includes("radio") ? "Option" : "City"}>
              {["Jakarta", "Bandung", "Surabaya", "Medan"].map((c) => (
                <MenuItem key={c} value={c}>{c}</MenuItem>
              ))}
            </CustomTextField>
          </Grid>
        )}
        {key.includes("date") && (
          <Grid size={{ xs: 12, md: 6 }}>
            <CustomTextField fullWidth type="datetime-local" label="Date Time" slotProps={{ inputLabel: { shrink: true } }} />
          </Grid>
        )}
        {key.includes("slider") && (
          <Grid size={12}>
            <Typography gutterBottom>Volume: {slider}</Typography>
            <Box
              component="input"
              type="range"
              min={0}
              max={100}
              value={slider}
              onChange={(e: any) => setSlider(Number(e.target.value))}
              style={{ width: "100%" }}
            />
          </Grid>
        )}
        {(key.includes("horizontal") || key.includes("vertical") || key.includes("custom") || key.includes("layout")) && (
          <Grid size={12}>
            <CustomTextField fullWidth multiline minRows={3} label="Notes" placeholder="KCSI form layout demo" />
          </Grid>
        )}
        {!key.includes("button") && (
          <Grid size={12}>
            <Stack direction="row" spacing={1}>
              <Button variant="contained">Submit</Button>
              <Button variant="outlined" color="secondary">Cancel</Button>
            </Stack>
          </Grid>
        )}
      </Grid>
    </DashboardCard>
  );
}

export function TablesApp({ title }: { title: string }) {
  const key = title.toLowerCase();
  const [q, setQ] = useState("");
  const rows = [
    { name: "Alya Putri", role: "Finance", status: "Active", budget: "$3.9k" },
    { name: "Bima Santoso", role: "Ops", status: "Active", budget: "$24.5k" },
    { name: "Citra Dewi", role: "Support", status: "Pending", budget: "$12.8k" },
    { name: "Dimas Pratama", role: "Sales", status: "Blocked", budget: "$2.4k" },
    { name: "Eka Wijaya", role: "Design", status: "Active", budget: "$8.1k" },
    { name: "Fajar Nugroho", role: "QA", status: "Pending", budget: "$5.4k" },
  ].filter((r) => !q || r.name.toLowerCase().includes(q.toLowerCase()) || r.role.toLowerCase().includes(q.toLowerCase()));

  const dense = key.includes("dense");
  const showFilter = key.includes("filter") || key.includes("search");

  return (
    <DashboardCard title={title}>
      {showFilter && (
        <CustomTextField
          fullWidth
          size="small"
          placeholder="Search table..."
          value={q}
          onChange={(e: any) => setQ(e.target.value)}
          sx={{ mb: 2 }}
        />
      )}
      <Table size={dense ? "small" : "medium"}>
        <TableHead>
          <TableRow>
            {["Name", "Role", "Status", "Budget", ""].map((h) => (
              <TableCell key={h || "actions"} sx={key.includes("sticky") ? { position: "sticky", top: 0, bgcolor: "background.paper", zIndex: 1 } : undefined}>
                <Typography fontWeight={700}>{h}</Typography>
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((r) => (
            <TableRow key={r.name} hover selected={key.includes("row selection")}>
              <TableCell>
                <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
                  {key.includes("row selection") && <Checkbox size="small" />}
                  <Avatar src={`https://api.dicebear.com/9.x/avataaars/svg?seed=${r.name}`} sx={{ width: dense ? 28 : 40, height: dense ? 28 : 40 }} />
                  <Typography fontWeight={600}>{r.name}</Typography>
                </Stack>
              </TableCell>
              <TableCell>{r.role}</TableCell>
              <TableCell><Chip size="small" label={r.status} color={r.status === "Active" ? "success" : r.status === "Pending" ? "warning" : "error"} /></TableCell>
              <TableCell>{r.budget}</TableCell>
              <TableCell align="right"><IconButton size="small"><IconTrash size={16} /></IconButton></TableCell>
            </TableRow>
          ))}
          {rows.length === 0 && (
            <TableRow>
              <TableCell colSpan={5}><Typography color="textSecondary" align="center">No records found</Typography></TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
      {(key.includes("pagination") || key.includes("basic")) && (
        <Stack direction="row" spacing={1} sx={{ mt: 2, justifyContent: "flex-end" }}>
          <Button size="small">Prev</Button>
          <Chip size="small" label="1" color="primary" />
          <Chip size="small" label="2" />
          <Button size="small">Next</Button>
        </Stack>
      )}
    </DashboardCard>
  );
}

export function PageApp({ title }: { title: string }) {
  const key = title.toLowerCase();
  if (key.includes("pricing")) {
    const plans = [
      { name: "Silver", price: "$10.99", features: ["3 Members", "Single Device"] },
      { name: "Bronze", price: "$22.99", features: ["5 Members", "Multiple Device"], featured: true },
      { name: "Gold", price: "$42.99", features: ["Unlimited", "Multiple Device"] },
    ];
    return (
      <Grid container spacing={3}>
        {plans.map((p) => (
          <Grid key={p.name} size={{ xs: 12, md: 4 }}>
            <DashboardCard title={p.name}>
              <Typography variant="h3" fontWeight={800} sx={{ mb: 2 }}>{p.price}</Typography>
              <Stack spacing={1} sx={{ mb: 2 }}>
                {p.features.map((f) => <Typography key={f}>✓ {f}</Typography>)}
              </Stack>
              <Button fullWidth variant={p.featured ? "contained" : "outlined"}>Choose {p.name}</Button>
            </DashboardCard>
          </Grid>
        ))}
      </Grid>
    );
  }
  return (
    <DashboardCard title={title}>
      <Typography color="textSecondary" sx={{ mb: 2 }}>
        KCSI-style page module for {title}.
      </Typography>
      <Rating defaultValue={4} readOnly />
      <Divider sx={{ my: 2 }} />
      <Button variant="contained">Continue</Button>
    </DashboardCard>
  );
}
