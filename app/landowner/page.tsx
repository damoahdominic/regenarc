"use client";

import {
  Box,
  Button,
  Card,
  CardContent,
  Container,
  FormControl,
  FormControlLabel,
  FormLabel,
  MenuItem,
  Radio,
  RadioGroup,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function LandownerPage() {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    role: "owner",
    acreage: "",
    location: "",
    landUse: "",
    allocableAcres: "",
    regenInterest: "",
    soilInterest: "",
    housingInterest: "",
    notes: "",
  });

  const update = <K extends keyof typeof form>(k: K, v: (typeof form)[K]) =>
    setForm((f) => ({ ...f, [k]: v }));

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    console.log("[landowner submit]", form);
    await new Promise((r) => setTimeout(r, 600));
    setSubmitted(true);
    setSubmitting(false);
  }

  if (submitted) {
    return (
      <>
        <Header />
        <Container maxWidth="sm" sx={{ py: { xs: 12, md: 16 }, textAlign: "center", flexGrow: 1 }}>
          <CheckCircleIcon sx={{ fontSize: 56, color: "primary.main", mb: 3 }} />
          <Typography variant="overline" color="primary">
            Received
          </Typography>
          <Typography variant="h3" sx={{ mt: 1, fontSize: { xs: "2rem", md: "2.75rem" } }}>
            Thanks, {form.name.split(" ")[0] || "friend"}.
          </Typography>
          <Typography sx={{ mt: 3, color: "text.secondary", fontSize: "1.1rem", lineHeight: 1.65 }}>
            Our team will review your acreage and land profile, and follow up
            within 48 hours with a tailored next step.
          </Typography>
          <Button
            component={Link}
            href="/"
            variant="outlined"
            color="inherit"
            sx={{ mt: 5, borderColor: "divider" }}
            startIcon={<ArrowBackIcon />}
          >
            Back to home
          </Button>
        </Container>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <Container maxWidth="md" sx={{ py: { xs: 6, md: 10 }, flexGrow: 1 }}>
        <Button
          component={Link}
          href="/"
          color="inherit"
          size="small"
          startIcon={<ArrowBackIcon fontSize="small" />}
          sx={{ color: "text.secondary", mb: 4 }}
        >
          back
        </Button>

        <Typography variant="overline" color="primary">
          Path 01 · Landowner
        </Typography>
        <Typography
          variant="h2"
          sx={{ mt: 1, fontSize: { xs: "2.25rem", md: "3.25rem" } }}
        >
          Tell us about your land.
        </Typography>
        <Typography sx={{ mt: 3, color: "text.secondary", fontSize: "1.1rem", lineHeight: 1.65, maxWidth: 640 }}>
          A few quick questions. We&apos;ll review and come back with what&apos;s
          possible — housing, regenerative design, soil amendments, or all three.
        </Typography>

        <Box component="form" onSubmit={onSubmit} sx={{ mt: 6 }}>
          <Stack spacing={4}>
            <Section title="About you" index="01">
              <TextField
                label="Full name"
                required
                value={form.name}
                onChange={(e) => update("name", e.target.value)}
              />
              <TextField
                label="Email"
                type="email"
                required
                value={form.email}
                onChange={(e) => update("email", e.target.value)}
              />
              <TextField
                label="Phone (optional)"
                value={form.phone}
                onChange={(e) => update("phone", e.target.value)}
              />
              <TextField
                select
                label="Your relationship to the land"
                value={form.role}
                onChange={(e) => update("role", e.target.value)}
              >
                <MenuItem value="owner">I own it</MenuItem>
                <MenuItem value="family-trust">Family land trust</MenuItem>
                <MenuItem value="legacy">Legacy / inherited</MenuItem>
                <MenuItem value="manager">Operator / manager</MenuItem>
                <MenuItem value="other">Other</MenuItem>
              </TextField>
            </Section>

            <Section title="The land" index="02">
              <TextField
                label="Total acreage"
                type="number"
                required
                value={form.acreage}
                onChange={(e) => update("acreage", e.target.value)}
                placeholder="e.g. 120"
                slotProps={{ htmlInput: { min: 0 } }}
              />
              <TextField
                label="Location (city / county / state)"
                required
                value={form.location}
                onChange={(e) => update("location", e.target.value)}
                placeholder="e.g. Sebastopol, Sonoma County, CA"
              />
              <TextField
                select
                label="Current use"
                value={form.landUse}
                onChange={(e) => update("landUse", e.target.value)}
              >
                <MenuItem value="">Select…</MenuItem>
                <MenuItem value="active-farm">Active farm</MenuItem>
                <MenuItem value="fallow">Fallow / unused</MenuItem>
                <MenuItem value="ranch">Ranch / grazing</MenuItem>
                <MenuItem value="mixed">Mixed use</MenuItem>
                <MenuItem value="other">Other</MenuItem>
              </TextField>
              <TextField
                label="Acres you'd consider allocating to housing"
                type="number"
                value={form.allocableAcres}
                onChange={(e) => update("allocableAcres", e.target.value)}
                placeholder="e.g. 10"
                slotProps={{ htmlInput: { min: 0 } }}
              />
            </Section>

            <Section title="Regenerative design & soil" index="03">
              <RadioField
                label="Have you considered regenerative practices on your land?"
                value={form.regenInterest}
                onChange={(v) => update("regenInterest", v)}
                options={[
                  ["already-doing", "Already doing it"],
                  ["curious", "Curious — tell me more"],
                  ["want-help", "Yes, and I want help"],
                  ["not-yet", "Not really"],
                ]}
              />
              <RadioField
                label="Interested in soil amendments that add long-term value to the property?"
                value={form.soilInterest}
                onChange={(v) => update("soilInterest", v)}
                options={[
                  ["yes", "Yes"],
                  ["tell-me-more", "Tell me more"],
                  ["no", "No"],
                ]}
              />
            </Section>

            <Section title="Housing development" index="04">
              <RadioField
                label="How interested are you in hosting affordable housing on your land?"
                value={form.housingInterest}
                onChange={(v) => update("housingInterest", v)}
                options={[
                  ["very", "Very interested"],
                  ["exploring", "Just exploring"],
                  ["skeptical", "Skeptical but open"],
                ]}
              />
              <TextField
                label="Anything else we should know?"
                value={form.notes}
                onChange={(e) => update("notes", e.target.value)}
                multiline
                minRows={4}
                placeholder="Easements, water rights, family situation, timing, anything…"
              />
            </Section>

            <Box
              sx={{
                pt: 3,
                borderTop: "1px solid",
                borderColor: "divider",
                display: "flex",
                flexDirection: { xs: "column", sm: "row" },
                gap: 2,
                alignItems: { xs: "stretch", sm: "center" },
                justifyContent: "space-between",
              }}
            >
              <Typography variant="caption" color="text.secondary" sx={{ maxWidth: 360 }}>
                Your information is reviewed by our team and never sold. We
                respond within 48 hours.
              </Typography>
              <Button
                type="submit"
                variant="contained"
                size="large"
                disableElevation
                disabled={submitting}
                endIcon={<ArrowForwardIcon />}
              >
                {submitting ? "Sending…" : "Submit"}
              </Button>
            </Box>
          </Stack>
        </Box>
      </Container>
      <Footer />
    </>
  );
}

function Section({
  title,
  index,
  children,
}: {
  title: string;
  index: string;
  children: React.ReactNode;
}) {
  return (
    <Card variant="outlined" sx={{ borderRadius: 3, bgcolor: "background.paper" }}>
      <CardContent sx={{ p: { xs: 3, md: 4 } }}>
        <Stack direction="row" spacing={1.5} alignItems="baseline" sx={{ mb: 3 }}>
          <Typography
            sx={{
              fontFamily: "var(--font-geist-mono), monospace",
              fontSize: "0.7rem",
              letterSpacing: "0.15em",
              color: "primary.main",
            }}
          >
            {index}
          </Typography>
          <Typography variant="h6">{title}</Typography>
        </Stack>
        <Stack spacing={3}>{children}</Stack>
      </CardContent>
    </Card>
  );
}

function RadioField({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: [string, string][];
}) {
  return (
    <FormControl>
      <FormLabel sx={{ fontSize: "0.9rem", fontWeight: 500, color: "text.primary", mb: 1.5, "&.Mui-focused": { color: "text.primary" } }}>
        {label}
      </FormLabel>
      <RadioGroup
        value={value}
        onChange={(e) => onChange(e.target.value)}
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)" },
          gap: 1,
        }}
      >
        {options.map(([val, lbl]) => (
          <FormControlLabel
            key={val}
            value={val}
            control={<Radio size="small" />}
            label={lbl}
            sx={{
              border: "1px solid",
              borderColor: value === val ? "primary.main" : "divider",
              bgcolor: value === val ? "rgba(47,90,63,0.06)" : "background.default",
              borderRadius: 2,
              m: 0,
              px: 1.5,
              py: 0.75,
              "& .MuiFormControlLabel-label": { fontSize: "0.9rem" },
            }}
          />
        ))}
      </RadioGroup>
    </FormControl>
  );
}
