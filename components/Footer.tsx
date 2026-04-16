"use client";

import { Box, Container, Stack, Typography, Link as MuiLink } from "@mui/material";

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        borderTop: "1px solid",
        borderColor: "divider",
        backgroundColor: "background.default",
        mt: "auto",
        py: 4,
      }}
    >
      <Container maxWidth="lg">
        <Stack
          spacing={2}
          sx={{
            flexDirection: { xs: "column", sm: "row" },
            justifyContent: "space-between",
            alignItems: { xs: "flex-start", sm: "center" },
          }}
        >
          <Stack direction="column" spacing={0.5}>
            <Typography
              variant="body2"
              sx={{
                fontFamily: "var(--font-geist-mono), ui-monospace, monospace",
                color: "text.primary",
              }}
            >
              regenarch.fyi
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Sonoma County pilot · Built at the hackathon, April 2026
            </Typography>
          </Stack>
          <Typography variant="caption" color="text.secondary">
            Built with{" "}
            <MuiLink
              href="https://openclawcode.org"
              target="_blank"
              rel="noopener"
              underline="hover"
              color="primary"
              sx={{ fontWeight: 500 }}
            >
              OpenClawCode
            </MuiLink>
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
}
