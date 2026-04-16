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
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import HandshakeIcon from "@mui/icons-material/Handshake";
import HomeWorkIcon from "@mui/icons-material/HomeWork";
import ConstructionIcon from "@mui/icons-material/Construction";
import ArchitectureIcon from "@mui/icons-material/Architecture";
import { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

type PartnerType =
  | ""
  | "investor"
  | "agent"
  | "adu"
  | "construction"
  | "architect";

const PARTNER_TYPES: {
  value: Exclude<PartnerType, "">;
  label: string;
  sub: string;
  icon: React.ReactNode;
}[] = [
  {
    value: "investor",
    label: "Financial partner / investor",
    sub: "Including long-term ground-lease capital",
    icon: <AccountBalanceIcon />,
  },
  {
    value: "agent",
    label: "Real estate agent",
    sub: "Have landowner referrals",
    icon: <HandshakeIcon />,
  },
  {
    value: "adu",
    label: "ADU company",
    sub: "Modular, prefab, or site-built",
    icon: <HomeWorkIcon />,
  },
  {
    value: "construction",
    label: "Construction company",
    sub: "GC, sub, or trades",
    icon: <ConstructionIcon />,
  },
  {
    value: "architect",
    label: "Architectural firm",
    sub: "Residential, regenerative, or community design",
    icon: <ArchitectureIcon />,
  },
];

export default function PartnerPage() {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    website: "",
    partnerType: "" as PartnerType,
    investorTicket: "",
    investorHorizon: "",
    agentReferrals: "",
    aduPriceRange: "",
    constructionRegion: "",
    architectFocus: "",
    regenerativeUnderstanding: "",
    bringToTable: "",
    notes: "",
  });

  const update = <K extends keyof typeof form>(k: K, v: (typeof form)[K]) =>
    setForm((f) => ({ ...f, [k]: v }));

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    console.log("[partner submit]", form);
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
            We&apos;ll route your submission to the right team and follow up
            within 48 hours.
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
          Path 02 · Partner
        </Typography>
        <Typography
          variant="h2"
          sx={{ mt: 1, fontSize: { xs: "2.25rem", md: "3.25rem" } }}
        >
          Tell us how you want to plug in.
        </Typography>
        <Typography sx={{ mt: 3, color: "text.secondary", fontSize: "1.1rem", lineHeight: 1.65, maxWidth: 640 }}>
          Capital, referrals, builds, design — there&apos;s a seat at this
          table for each. Pick what fits and we&apos;ll route you to the right
          team.
        </Typography>

        <Box component="form" onSubmit={onSubmit} sx={{ mt: 6 }}>
          <Stack spacing={4}>
            <Section title="What kind of partner are you?" index="01">
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)" },
                  gap: 1.5,
                }}
              >
                {PARTNER_TYPES.map((p) => {
                  const selected = form.partnerType === p.value;
                  return (
                    <Card
                      key={p.value}
                      variant="outlined"
                      onClick={() => update("partnerType", p.value)}
                      sx={{
                        cursor: "pointer",
                        borderRadius: 2,
                        borderColor: selected ? "primary.main" : "divider",
                        bgcolor: selected ? "rgba(47,90,63,0.06)" : "background.default",
                        transition: "all .15s ease",
                        "&:hover": { borderColor: selected ? "primary.main" : "text.disabled" },
                      }}
                    >
                      <CardContent sx={{ p: 2.5, "&:last-child": { pb: 2.5 } }}>
                        <Stack direction="row" spacing={1.5} alignItems="center">
                          <Box
                            sx={{
                              color: selected ? "primary.main" : "text.secondary",
                              display: "flex",
                            }}
                          >
                            {p.icon}
                          </Box>
                          <Box sx={{ flexGrow: 1 }}>
                            <Typography
                              sx={{
                                fontWeight: 500,
                                color: selected ? "primary.dark" : "text.primary",
                                fontSize: "0.95rem",
                              }}
                            >
                              {p.label}
                            </Typography>
                            <Typography
                              variant="caption"
                              sx={{
                                color: selected ? "primary.dark" : "text.secondary",
                              }}
                            >
                              {p.sub}
                            </Typography>
                          </Box>
                        </Stack>
                      </CardContent>
                    </Card>
                  );
                })}
              </Box>
            </Section>

            <Section title="About you" index="02">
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
                label="Company / firm"
                value={form.company}
                onChange={(e) => update("company", e.target.value)}
              />
              <TextField
                label="Website (optional)"
                value={form.website}
                onChange={(e) => update("website", e.target.value)}
                placeholder="https://"
              />
            </Section>

            {form.partnerType === "investor" && (
              <Section title="Investor profile" index="03">
                <TextField
                  select
                  label="Typical ticket size"
                  value={form.investorTicket}
                  onChange={(e) => update("investorTicket", e.target.value)}
                >
                  <MenuItem value="">Select…</MenuItem>
                  <MenuItem value="<250k">Under $250K</MenuItem>
                  <MenuItem value="250k-1m">$250K – $1M</MenuItem>
                  <MenuItem value="1m-5m">$1M – $5M</MenuItem>
                  <MenuItem value="5m-25m">$5M – $25M</MenuItem>
                  <MenuItem value="25m+">$25M+</MenuItem>
                </TextField>
                <RadioField
                  label="Comfortable with multi-generational time horizons?"
                  value={form.investorHorizon}
                  onChange={(v) => update("investorHorizon", v)}
                  options={[
                    ["yes", "Yes — that's the appeal"],
                    ["maybe", "Open to it"],
                    ["no", "Need shorter horizon"],
                  ]}
                />
              </Section>
            )}

            {form.partnerType === "agent" && (
              <Section title="Referral profile" index="03">
                <TextField
                  label="Roughly how many landowner referrals could you bring per year?"
                  value={form.agentReferrals}
                  onChange={(e) => update("agentReferrals", e.target.value)}
                  placeholder="e.g. 5–10"
                />
              </Section>
            )}

            {form.partnerType === "adu" && (
              <Section title="Build profile" index="03">
                <TextField
                  label="Typical price range per unit"
                  value={form.aduPriceRange}
                  onChange={(e) => update("aduPriceRange", e.target.value)}
                  placeholder="e.g. $150K–$250K"
                />
              </Section>
            )}

            {form.partnerType === "construction" && (
              <Section title="Build profile" index="03">
                <TextField
                  label="Region(s) you build in"
                  value={form.constructionRegion}
                  onChange={(e) => update("constructionRegion", e.target.value)}
                  placeholder="e.g. Sonoma + Marin"
                />
              </Section>
            )}

            {form.partnerType === "architect" && (
              <Section title="Design focus" index="03">
                <TextField
                  label="Primary focus areas"
                  value={form.architectFocus}
                  onChange={(e) => update("architectFocus", e.target.value)}
                  placeholder="e.g. small-footprint residential, permaculture-integrated"
                />
              </Section>
            )}

            <Section title="Alignment" index="04">
              <RadioField
                label="How familiar are you with regenerative design / soil management?"
                value={form.regenerativeUnderstanding}
                onChange={(v) => update("regenerativeUnderstanding", v)}
                options={[
                  ["expert", "Expert / practitioner"],
                  ["familiar", "Familiar"],
                  ["learning", "Learning"],
                  ["new", "Brand new"],
                ]}
              />
              <TextField
                label="What do you bring to the table?"
                value={form.bringToTable}
                onChange={(e) => update("bringToTable", e.target.value)}
                multiline
                minRows={4}
                placeholder="Capital, capacity, expertise, network…"
              />
              <TextField
                label="Anything else?"
                value={form.notes}
                onChange={(e) => update("notes", e.target.value)}
                multiline
                minRows={3}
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
                Your submission is routed to the appropriate team. We respond
                within 48 hours.
              </Typography>
              <Button
                type="submit"
                variant="contained"
                size="large"
                disableElevation
                disabled={submitting || !form.partnerType}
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
