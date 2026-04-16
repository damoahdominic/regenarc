"use client";

import { AppBar, Box, Container, Stack, Toolbar, Button } from "@mui/material";
import Link from "next/link";

export default function Header() {
  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        backgroundColor: "rgba(250,248,245,0.8)",
        backdropFilter: "blur(8px)",
        borderBottom: "1px solid",
        borderColor: "divider",
        color: "text.primary",
      }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ minHeight: 64 }}>
          <Box
            component={Link}
            href="/"
            sx={{
              fontFamily: "var(--font-geist-mono), ui-monospace, monospace",
              fontSize: "0.95rem",
              textDecoration: "none",
              color: "text.primary",
              letterSpacing: "-0.01em",
            }}
          >
            regenarch
            <Box component="span" sx={{ color: "primary.main" }}>
              .fyi
            </Box>
          </Box>
          <Box sx={{ flexGrow: 1 }} />
          <Stack
            direction="row"
            spacing={1}
            sx={{ display: { xs: "none", md: "flex" } }}
          >
            <Button component="a" href="/#model" color="inherit" size="small">
              The Model
            </Button>
            <Button component="a" href="/#math" color="inherit" size="small">
              The Math
            </Button>
            <Button component="a" href="/#events" color="inherit" size="small">
              Events
            </Button>
            <Button
              component={Link}
              href="/landowner"
              color="inherit"
              size="small"
            >
              Landowners
            </Button>
            <Button
              component={Link}
              href="/partner"
              variant="contained"
              size="small"
              disableElevation
            >
              Partner with us
            </Button>
          </Stack>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
