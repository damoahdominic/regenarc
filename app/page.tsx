"use client";

import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  Stack,
  Typography,
} from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import HomeWorkIcon from "@mui/icons-material/HomeWork";
import HandshakeIcon from "@mui/icons-material/Handshake";
import GrassIcon from "@mui/icons-material/Grass";
import LandscapeIcon from "@mui/icons-material/Landscape";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import StarIcon from "@mui/icons-material/Star";
import EventIcon from "@mui/icons-material/Event";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import GroupsIcon from "@mui/icons-material/Groups";
import ScheduleIcon from "@mui/icons-material/Schedule";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import Link from "next/link";
import dynamic from "next/dynamic";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const SonomaMap = dynamic(() => import("@/components/SonomaMap"), {
  ssr: false,
  loading: () => (
    <Box
      sx={{
        height: "100%",
        width: "100%",
        bgcolor: "#F1ECE3",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "text.secondary",
        fontFamily: "var(--font-geist-mono), monospace",
        fontSize: "0.8rem",
      }}
    >
      loading map…
    </Box>
  ),
});

const PILLARS = [
  {
    n: "01",
    icon: <HomeWorkIcon fontSize="small" />,
    title: "Affordable housing",
    body: "Built on your land via a 99-year ground lease. No cost to you; no speculation on the dirt.",
  },
  {
    n: "02",
    icon: <GrassIcon fontSize="small" />,
    title: "Regenerative design",
    body: "Working farm and landscape design that integrates with the housing — not bolted on.",
  },
  {
    n: "03",
    icon: <LandscapeIcon fontSize="small" />,
    title: "Legacy soil management",
    body: "Soil amendments that improve water retention and add long-term value to the property itself.",
  },
];

const STATS = [
  { v: "100+", label: "acres typical landowner profile" },
  { v: "10", label: "acres allocated per micro-community" },
  { v: "12", label: "units per site, regenerative farm bundled in" },
  { v: "40–60%", label: "cost reduction by skipping land cost" },
];

const PARTNERS: {
  name: string;
  url: string;
  why: string;
  angle: string;
  contact?: string;
  best?: boolean;
}[] = [
  {
    name: "Sonoma Land Trust",
    url: "https://sonomalandtrust.org",
    why: "Already works with 100+ acre landowners on conservation.",
    angle: 'Co-host: "Conservation + Regenerative Housing".',
    contact: "info@sonomalandtrust.org",
    best: true,
  },
  {
    name: "Farm Trails Sonoma",
    url: "https://farmtrails.org",
    why: "Network of 100+ farms across Sonoma County.",
    angle: "Educational farm tour + info session.",
  },
  {
    name: "UC Cooperative Extension",
    url: "https://cesonoma.ucanr.edu",
    why: "Reaches commercial and new farmers; university-backed credibility.",
    angle: "Co-hosted workshop on alternative land use.",
  },
  {
    name: "Sonoma County Winegrowers",
    url: "https://sonomawinegrape.org",
    why: "Vineyard owners often hold 50–500+ acre properties.",
    angle: '"Monetize non-vineyard acreage."',
  },
];

const EVENT_AGENDA = [
  ["10 min", "The affordable housing crisis in Sonoma"],
  ["15 min", "The regenarch model — 99-year lease, no land cost"],
  ["15 min", "Case study + math walkthrough"],
  ["20 min", "Q&A and 1-on-1 signups"],
];

export default function Home() {
  return (
    <>
      <Header />

      <Box component="main" sx={{ flexGrow: 1 }}>
        {/* Hero */}
        <Box
          sx={{
            background:
              "linear-gradient(180deg, var(--mui-palette-background-default) 0%, var(--mui-palette-background-paper) 100%)",
          }}
        >
          <Container maxWidth="lg" sx={{ pt: { xs: 8, md: 12 }, pb: { xs: 8, md: 12 } }}>
            <Box
              sx={{
                display: "grid",
                gap: { xs: 5, md: 6 },
                gridTemplateColumns: { xs: "1fr", md: "1.05fr 1fr" },
                alignItems: "center",
              }}
            >
              <Box>
                <Chip
                  label="Sonoma County Pilot · $50M Target Fund"
                  color="primary"
                  variant="outlined"
                  sx={{
                    fontFamily: "var(--font-geist-mono), ui-monospace, monospace",
                    fontSize: "0.7rem",
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    borderRadius: 1,
                    height: 26,
                  }}
                />
                <Typography
                  variant="h1"
                  sx={{
                    mt: 3,
                    fontSize: { xs: "2.25rem", sm: "2.75rem", md: "3.75rem" },
                  }}
                >
                  Affordable housing,{" "}
                  <Box component="span" sx={{ color: "primary.main" }}>
                    built on land that pays itself off.
                  </Box>
                </Typography>
                <Typography
                  sx={{
                    mt: 3,
                    fontSize: { xs: "1rem", md: "1.1rem" },
                    color: "text.secondary",
                    lineHeight: 1.65,
                  }}
                >
                  A turnkey solution for landowners — regenerative design, legacy
                  soil management, and affordable housing on a 99-year ground
                  lease. Paired with patient capital seeking multi-generational
                  holds.
                </Typography>

                <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ mt: 4 }}>
                  <Button
                    component={Link}
                    href="/landowner"
                    variant="contained"
                    size="large"
                    disableElevation
                    endIcon={<ArrowForwardIcon />}
                  >
                    I own land
                  </Button>
                  <Button
                    component={Link}
                    href="/partner"
                    variant="outlined"
                    size="large"
                    color="inherit"
                    endIcon={<ArrowForwardIcon />}
                    sx={{ borderColor: "divider" }}
                  >
                    I want to partner
                  </Button>
                </Stack>
              </Box>

              <Box
                sx={{
                  position: "relative",
                  height: { xs: 360, sm: 420, md: 520 },
                  width: "100%",
                  borderRadius: 3,
                  overflow: "hidden",
                  border: "1px solid",
                  borderColor: "divider",
                  boxShadow: "0 12px 40px rgba(42,37,32,0.08)",
                }}
              >
                <SonomaMap />
                <Box
                  sx={{
                    position: "absolute",
                    bottom: 12,
                    left: 12,
                    bgcolor: "rgba(255,251,243,0.92)",
                    backdropFilter: "blur(6px)",
                    border: "1px solid",
                    borderColor: "divider",
                    borderRadius: 2,
                    px: 1.5,
                    py: 1,
                    zIndex: 500,
                    pointerEvents: "none",
                    maxWidth: 220,
                  }}
                >
                  <Typography
                    sx={{
                      fontFamily: "var(--font-geist-mono), monospace",
                      fontSize: "0.65rem",
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      color: "primary.main",
                    }}
                  >
                    Sonoma County
                  </Typography>
                  <Typography variant="caption" color="text.secondary" sx={{ display: "block", lineHeight: 1.45 }}>
                    Pilot site + active landowner pipeline. Click pins to explore.
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Container>
        </Box>

        {/* The Model */}
        <Box id="model" sx={{ borderTop: "1px solid", borderColor: "divider", bgcolor: "background.paper" }}>
          <Container maxWidth="lg" sx={{ py: { xs: 8, md: 12 } }}>
            <Typography variant="overline" color="text.secondary">
              The turnkey solution
            </Typography>
            <Typography variant="h2" sx={{ mt: 1, fontSize: { xs: "1.75rem", md: "2.5rem" }, maxWidth: 720 }}>
              Three things for the landowner. One thing for the capital partner.
            </Typography>

            <Box
              sx={{
                mt: 6,
                display: "grid",
                gap: 2.5,
                gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
              }}
            >
              {PILLARS.map((p) => (
                <Card
                  key={p.n}
                  variant="outlined"
                  sx={{ borderRadius: 3, bgcolor: "background.default", height: "100%" }}
                >
                  <CardContent sx={{ p: 4 }}>
                    <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 2 }}>
                      <Box sx={{ color: "primary.main" }}>{p.icon}</Box>
                      <Typography
                        sx={{
                          fontFamily: "var(--font-geist-mono), monospace",
                          fontSize: "0.75rem",
                          color: "primary.main",
                        }}
                      >
                        {p.n}
                      </Typography>
                    </Stack>
                    <Typography variant="h6" sx={{ mb: 1 }}>
                      {p.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                      {p.body}
                    </Typography>
                  </CardContent>
                </Card>
              ))}
            </Box>

            <Card
              sx={{
                mt: 2.5,
                borderRadius: 3,
                bgcolor: "rgba(47,90,63,0.06)",
                border: "1px solid",
                borderColor: "rgba(47,90,63,0.25)",
              }}
              elevation={0}
            >
              <CardContent sx={{ p: 4 }}>
                <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 2 }}>
                  <AccountBalanceIcon fontSize="small" sx={{ color: "primary.dark" }} />
                  <Typography
                    sx={{
                      fontFamily: "var(--font-geist-mono), monospace",
                      fontSize: "0.75rem",
                      color: "primary.dark",
                    }}
                  >
                    04
                  </Typography>
                </Stack>
                <Typography variant="h6" sx={{ mb: 1, color: "primary.dark" }}>
                  For capital: a multi-generational land asset class
                </Typography>
                <Typography variant="body2" sx={{ lineHeight: 1.6, color: "primary.dark", maxWidth: 720 }}>
                  A new vehicle for HNW capital that wants long-duration,
                  low-yield land holds — the kind of multi-generational position
                  families used to build with timber and farmland.
                </Typography>
              </CardContent>
            </Card>
          </Container>
        </Box>

        {/* The Math */}
        <Box id="math" sx={{ borderTop: "1px solid", borderColor: "divider" }}>
          <Container maxWidth="lg" sx={{ py: { xs: 8, md: 12 } }}>
            <Typography variant="overline" color="text.secondary">
              The math
            </Typography>
            <Typography variant="h2" sx={{ mt: 1, fontSize: { xs: "1.75rem", md: "2.5rem" }, maxWidth: 720 }}>
              10 acres of fallow becomes 12 homes and a working farm.
            </Typography>

            <Box
              sx={{
                mt: 6,
                display: "grid",
                gap: 3,
                gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(4, 1fr)" },
              }}
            >
              {STATS.map((s) => (
                <Box
                  key={s.label}
                  sx={{
                    pl: 3,
                    borderLeft: "3px solid",
                    borderColor: "primary.main",
                  }}
                >
                  <Typography
                    sx={{
                      fontFamily: "var(--font-geist-mono), monospace",
                      fontSize: { xs: "2rem", md: "2.5rem" },
                      fontWeight: 600,
                      lineHeight: 1.1,
                    }}
                  >
                    {s.v}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                    {s.label}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Container>
        </Box>

        {/* Events & Outreach */}
        <Box id="events" sx={{ borderTop: "1px solid", borderColor: "divider", bgcolor: "background.paper" }}>
          <Container maxWidth="lg" sx={{ py: { xs: 8, md: 12 } }}>
            <Typography variant="overline" color="text.secondary">
              Events & outreach
            </Typography>
            <Typography variant="h2" sx={{ mt: 1, fontSize: { xs: "1.75rem", md: "2.5rem" }, maxWidth: 720 }}>
              How we&apos;re reaching the right landowners.
            </Typography>
            <Typography sx={{ mt: 3, maxWidth: 680, color: "text.secondary", lineHeight: 1.65 }}>
              Sonoma already has the trust networks and the educational
              channels. We&apos;re partnering with the orgs that already speak to
              50+ acre landowners — then bringing them into the room.
            </Typography>

            <Box
              sx={{
                mt: 6,
                display: "grid",
                gap: { xs: 4, md: 5 },
                gridTemplateColumns: { xs: "1fr", lg: "1.1fr 1fr" },
                alignItems: "start",
              }}
            >
              {/* Partners list */}
              <Box>
                <Typography
                  variant="overline"
                  sx={{ color: "text.secondary", mb: 2, display: "block" }}
                >
                  Outreach partners
                </Typography>
                <Box
                  sx={{
                    display: "grid",
                    gap: 2,
                    gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)" },
                  }}
                >
                  {PARTNERS.map((p) => (
                    <Card
                      key={p.name}
                      variant="outlined"
                      sx={{
                        borderRadius: 3,
                        bgcolor: "background.default",
                        borderColor: p.best ? "secondary.main" : "divider",
                        position: "relative",
                        transition: "transform .15s ease",
                        "&:hover": { transform: "translateY(-2px)" },
                      }}
                    >
                      {p.best && (
                        <Chip
                          icon={<StarIcon sx={{ fontSize: 14 }} />}
                          label="Best lead"
                          size="small"
                          sx={{
                            position: "absolute",
                            top: 12,
                            right: 12,
                            bgcolor: "secondary.main",
                            color: "secondary.contrastText",
                            fontWeight: 500,
                            height: 22,
                            fontSize: "0.7rem",
                            "& .MuiChip-icon": { color: "secondary.contrastText" },
                          }}
                        />
                      )}
                      <CardContent sx={{ p: 3 }}>
                        <Typography
                          component="a"
                          href={p.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          sx={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 0.75,
                            fontSize: "1.05rem",
                            fontWeight: 600,
                            color: "text.primary",
                            textDecoration: "none",
                            "&:hover": { color: "primary.main" },
                          }}
                        >
                          {p.name}
                          <OpenInNewIcon sx={{ fontSize: 14, opacity: 0.5 }} />
                        </Typography>
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{ mt: 1.5, lineHeight: 1.55 }}
                        >
                          {p.why}
                        </Typography>
                        <Typography
                          variant="body2"
                          sx={{ mt: 1.5, lineHeight: 1.55, color: "primary.dark", fontWeight: 500 }}
                        >
                          {p.angle}
                        </Typography>
                        {p.contact && (
                          <Typography
                            component="a"
                            href={`mailto:${p.contact}`}
                            sx={{
                              mt: 2,
                              display: "block",
                              fontFamily: "var(--font-geist-mono), monospace",
                              fontSize: "0.75rem",
                              color: "primary.main",
                              textDecoration: "none",
                              "&:hover": { textDecoration: "underline" },
                            }}
                          >
                            {p.contact}
                          </Typography>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </Box>
              </Box>

              {/* Featured event */}
              <Box>
                <Typography
                  variant="overline"
                  sx={{ color: "text.secondary", mb: 2, display: "block" }}
                >
                  Recommended event format
                </Typography>
                <Card
                  sx={{
                    borderRadius: 3,
                    bgcolor: "primary.main",
                    color: "primary.contrastText",
                    border: 0,
                  }}
                  elevation={0}
                >
                  <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                    <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
                      <Chip
                        icon={<EventIcon sx={{ fontSize: 14, color: "inherit !important" }} />}
                        label="Landowner Info Session"
                        size="small"
                        sx={{
                          bgcolor: "rgba(255,255,255,0.18)",
                          color: "inherit",
                          fontWeight: 500,
                          height: 22,
                          fontSize: "0.7rem",
                          "& .MuiChip-icon": { color: "inherit" },
                        }}
                      />
                    </Stack>
                    <Typography variant="h5" sx={{ lineHeight: 1.25 }}>
                      New revenue from agricultural land.
                    </Typography>

                    <Stack
                      spacing={1.25}
                      sx={{
                        mt: 3,
                        pb: 2.5,
                        mb: 2.5,
                        borderBottom: "1px solid rgba(255,255,255,0.18)",
                      }}
                    >
                      <Stack direction="row" spacing={1.25} alignItems="center">
                        <LocationOnIcon sx={{ fontSize: 18, opacity: 0.85 }} />
                        <Typography variant="body2">
                          Sonoma County · partner farm or community center
                        </Typography>
                      </Stack>
                      <Stack direction="row" spacing={1.25} alignItems="center">
                        <GroupsIcon sx={{ fontSize: 18, opacity: 0.85 }} />
                        <Typography variant="body2">
                          20–40 landowners with 50+ acres
                        </Typography>
                      </Stack>
                      <Stack direction="row" spacing={1.25} alignItems="center">
                        <ScheduleIcon sx={{ fontSize: 18, opacity: 0.85 }} />
                        <Typography variant="body2">
                          ~60 minutes total
                        </Typography>
                      </Stack>
                    </Stack>

                    <Typography
                      variant="overline"
                      sx={{ opacity: 0.7, display: "block", mb: 1.5 }}
                    >
                      Agenda
                    </Typography>
                    <Stack spacing={1.25}>
                      {EVENT_AGENDA.map(([time, item]) => (
                        <Stack
                          key={item}
                          direction="row"
                          spacing={2}
                          alignItems="baseline"
                        >
                          <Box
                            sx={{
                              fontFamily: "var(--font-geist-mono), monospace",
                              fontSize: "0.75rem",
                              opacity: 0.75,
                              minWidth: 56,
                            }}
                          >
                            {time}
                          </Box>
                          <Typography variant="body2" sx={{ lineHeight: 1.5 }}>
                            {item}
                          </Typography>
                        </Stack>
                      ))}
                    </Stack>

                    <Button
                      component={Link}
                      href="/partner"
                      variant="contained"
                      color="secondary"
                      size="large"
                      disableElevation
                      endIcon={<ArrowForwardIcon />}
                      sx={{ mt: 4 }}
                    >
                      Co-host with us
                    </Button>
                  </CardContent>
                </Card>
              </Box>
            </Box>
          </Container>
        </Box>

        {/* Get Involved */}
        <Box id="paths" sx={{ borderTop: "1px solid", borderColor: "divider", bgcolor: "#1F1B16", color: "#FAF8F5" }}>
          <Container maxWidth="lg" sx={{ py: { xs: 10, md: 14 } }}>
            <Typography
              variant="overline"
              sx={{ color: "secondary.main" }}
            >
              Get involved
            </Typography>
            <Typography variant="h2" sx={{ mt: 1, fontSize: { xs: "1.75rem", md: "2.5rem" }, maxWidth: 720 }}>
              Two doors. Pick the one that fits.
            </Typography>

            <Box
              sx={{
                mt: 6,
                display: "grid",
                gap: 2.5,
                gridTemplateColumns: { xs: "1fr", md: "repeat(2, 1fr)" },
              }}
            >
              <PathCard
                href="/landowner"
                index="Path 01"
                title="I own land"
                icon={<LandscapeIcon />}
                body="Farmers with 100+ acres, legacy landowners, family land trusts. Tell us about your acreage — we'll tell you what's possible."
              />
              <PathCard
                href="/partner"
                index="Path 02"
                title="I want to partner"
                icon={<HandshakeIcon />}
                body="Investors, real estate agents, ADU builders, construction crews, architects. One questionnaire, routed to the right team."
              />
            </Box>
          </Container>
        </Box>
      </Box>

      <Footer />
    </>
  );
}

function PathCard({
  href,
  index,
  title,
  body,
  icon,
}: {
  href: string;
  index: string;
  title: string;
  body: string;
  icon: React.ReactNode;
}) {
  return (
    <Card
      component={Link}
      href={href}
      sx={{
        borderRadius: 3,
        bgcolor: "transparent",
        border: "1px solid rgba(250,248,245,0.18)",
        color: "inherit",
        textDecoration: "none",
        transition: "all .15s ease",
        "&:hover": { borderColor: "secondary.main", transform: "translateY(-2px)" },
      }}
      elevation={0}
    >
      <CardContent sx={{ p: 4 }}>
        <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 2 }}>
          <Box sx={{ color: "secondary.main" }}>{icon}</Box>
          <Typography
            sx={{
              fontFamily: "var(--font-geist-mono), monospace",
              fontSize: "0.7rem",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "secondary.main",
            }}
          >
            {index}
          </Typography>
        </Stack>
        <Typography variant="h5" sx={{ mb: 1.5 }}>
          {title}
        </Typography>
        <Typography sx={{ color: "rgba(250,248,245,0.75)", lineHeight: 1.65, mb: 3 }}>
          {body}
        </Typography>
        <Stack direction="row" alignItems="center" spacing={1} sx={{ color: "secondary.main" }}>
          <Typography
            sx={{
              fontFamily: "var(--font-geist-mono), monospace",
              fontSize: "0.85rem",
            }}
          >
            Start the questionnaire
          </Typography>
          <ArrowForwardIcon fontSize="small" />
        </Stack>
      </CardContent>
    </Card>
  );
}
