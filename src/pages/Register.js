import React from "react";
import { Box, Typography, Link, Grid } from "@mui/material";

function Footer() {
  return (
    <Box
      sx={{
        backgroundColor: "#003366",
        color: "#fff",
        mt: 6,
        py: 4,
      }}
    >
      <Grid container spacing={4} justifyContent="center">
        {/* Column 1 - Logo & About */}
        <Grid item xs={12} sm={6} md={4}>
          <Typography variant="h6" fontWeight="bold" gutterBottom>
            MediStore
          </Typography>
          <Typography variant="body2">
            Your trusted online medical store. Get genuine medicines at the best
            prices, delivered to your doorstep.
          </Typography>
        </Grid>

        {/* Column 2 - Quick Links */}
        <Grid item xs={12} sm={6} md={2}>
          <Typography variant="h6" fontWeight="bold" gutterBottom>
            Quick Links
          </Typography>
          <Link href="/" color="inherit" underline="hover" display="block">
            Home
          </Link>
          <Link href="/about" color="inherit" underline="hover" display="block">
            About
          </Link>
          <Link href="/contact" color="inherit" underline="hover" display="block">
            Contact
          </Link>
        </Grid>

        {/* Column 3 - Contact Info */}
        <Grid item xs={12} sm={6} md={3}>
          <Typography variant="h6" fontWeight="bold" gutterBottom>
            Contact Us
          </Typography>
          <Typography variant="body2"> 123 Main Street, Bangalore</Typography>
          <Typography variant="body2"> +91 78069 </Typography>
          <Typography variant="body2">✉ support@medistore.com</Typography>
        </Grid>
      </Grid>

      {/* Bottom Bar */}
      <Box
     sx={{
    position: "fixed",
    bottom: 0,
    width: "100%",
    backgroundColor: "#003366",
    color: "#fff",
    textAlign: "center",
    py: 1
  }}
>
  © 2025 MediStore. All rights reserved.
</Box>

    </Box>
  );
}

export default Footer;
