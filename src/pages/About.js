import React, { useState, useRef } from "react";
import {
  AppBar,
  Toolbar,
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Grid,
  TextField,
  Typography,
  InputAdornment,
  IconButton,
  Box
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

function Post() {
  const [searchTerm, setSearchTerm] = useState("");
  const [openMenu, setOpenMenu] = useState(null);
  const productRefs = useRef({});

  const handleOpen = (e, menu) => {
    setOpenMenu(menu);
  };

  const handleClose = () => {
    setOpenMenu(null);
  };

  const products = [
    {
      id: 1,
      name: "Pacimol 500 Tablet 15's",
      desc: "Paracetamol - 500mg",
      price: 12,
      oldPrice: 15,
      discount: "20% off",
      img: "https://img.clevup.in/82900/1657277438051_SKU-0875_1.jpg?width=600&format=webp"
    },
    {
      id: 2,
      name: "Dolo-650 Tablet 15's",
      desc: "Paracetamol - 650mg",
      price: 30.15,
      oldPrice: 33.5,
      discount: "10% off",
      img: "https://5.imimg.com/data5/SELLER/Default/2024/3/401485913/IC/BH/US/38509937/calcijoint-d3-tablets-500x500.jpg"
    },
    {
      id: 3,
      name: "Ushnol Rapid",
      desc: "60 ml Suspension",
      price: 24.47,
      oldPrice: 26.3,
      discount: "10% off",
      img: "https://images.apollo247.in/pub/media/catalog/product/D/O/DOL0193_2_1.jpg"
    },
    {
      id: 4,
      name: "Cool Patch",
      desc: "Cooling Gel Strip, 1 Count",
      price: 30,
      oldPrice: null,
      discount: null,
      img: "https://images.apollo247.in/pub/media/catalog/product/A/P/APC0070_1-JULY23_1.jpg"
    },
    {
      id: 5,
      name: "PNIMOSET",
      desc: "Paracetamol - 500mg",
      price: 500,
      oldPrice: 15,
      discount: "20% off",
      img: "https://www.biofieldpharma.com/wp-content/uploads/2023/06/BIOFIELD-NIMOSET-P-TAB-1-scaled.jpg"
    },
    {
      id: 6,
      name: "Stomach Pain Tablets",
      desc: "Paracetamol - 650mg",
      price: 300,
      oldPrice: 33.5,
      discount: "10% off",
      img: "https://zeelabpharmacy.com/uploads/files/MW5ff6cb4067b52-400X.jpg"
    },
    {
      id: 7,
      name: "Ulcers Tablets",
      desc: "60 ml Suspension",
      price: 250,
      oldPrice: 26.3,
      discount: "10% off",
      img: "https://www.neuroconinc.com/wp-content/uploads/2020/07/ikcinz-25.jpg"
    },
    {
      id: 8,
      name: "Headache Tablets",
      desc: "Cooling Gel Strip, 1 Count",
      price: 30,
      oldPrice: null,
      discount: null,
      img: "https://www.netmeds.com/images/product-v1/600x600/904518/defenac_p_green_tablet_10s_106701_0_1.jpg"
    }
  ];

  const handleSearch = () => {
    const targetProduct = products.find((p) =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    if (targetProduct && productRefs.current[targetProduct.id]) {
      productRefs.current[targetProduct.id].scrollIntoView({
        behavior: "smooth",
        block: "center"
      });
    }
  };

  return (
    <Box>
      {/* Top Menu */}
      <AppBar position="static" sx={{ backgroundColor: "#195A58", boxShadow: "none" }}>
        <Toolbar sx={{ justifyContent: "center", gap: 2 }}>
          <Box
            onMouseEnter={(e) => handleOpen(e, "baby")}
            onMouseLeave={handleClose}
          >
            <Button sx={{ color: "white", fontWeight: "bold" }}>Baby Care</Button>
            {openMenu === "baby" && (
              <Box
                sx={{
                  position: "absolute",
                  top: "40px",
                  left: 0,
                  width: "40%",
                  backgroundColor: "black",
                  boxShadow: 3,
                  p: 3,
                  zIndex: 1000
                }}
              >
                <Grid container spacing={2}>
                  <Grid item xs={3}>
                    <Typography variant="subtitle1" fontWeight="bold">
                      Diapering
                    </Typography>
                    <Typography>Diapers</Typography>
                    <Typography>Wipes</Typography>
                    <Typography
                      variant="subtitle1"
                      fontWeight="bold"
                      sx={{ mt: 2 }}
                    >
                      Diaper By Weight
                    </Typography>
                    <Typography>0 to 7 Kg</Typography>
                    <Typography>7 to 14 Kg</Typography>
                    <Typography>14 to 18 Kg</Typography>
                    <Typography>Above 18 Kg</Typography>
                  </Grid>

                  <Grid item xs={3} sx={{ backgroundColor: "#222" }}>
                    <Typography variant="subtitle1" fontWeight="bold">
                      Baby Food
                    </Typography>
                    <Typography>Baby Cereals</Typography>
                    <Typography>Formula Milk</Typography>
                  </Grid>

                  <Grid item xs={3}>
                    <Typography variant="subtitle1" fontWeight="bold">
                      Baby Skin Care
                    </Typography>
                    <Typography>Baby Creams</Typography>
                    <Typography>Baby Lotions</Typography>
                    <Typography>Baby Massage Oils</Typography>
                    <Typography>Baby Lip Balms</Typography>
                    <Typography>Baby Sunscreens</Typography>
                    <Typography>Baby Powders</Typography>
                    <Typography>Rash Creams</Typography>
                  </Grid>
                </Grid>
              </Box>
            )}
          </Box>

          <Button sx={{ color: "white", fontWeight: "bold" }}>
            Nutritional Drinks & Supplements
          </Button>
          <Button sx={{ color: "white", fontWeight: "bold" }}>Women Care</Button>
        </Toolbar>
      </AppBar>

      <Card
        sx={{
          backgroundImage:
            "url(https://www.sapiens.org/app/uploads/2021/05/01_hands-holding-pills-and-syringes.jpg)",
          backgroundPosition: "center",
          backgroundSize: "cover",
          color: "white",
          padding: 0
        }}
      >
        <CardContent sx={{ p: 4 }}>
          <Typography
            variant="h3"
            align="center"
            gutterBottom
            sx={{ fontWeight: "bold", color: 'black' }}
          >
            Buy Medicines and Essentials
          </Typography>

          <Grid container justifyContent="center">
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                placeholder="Search Medicines"
                variant="outlined"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                sx={{
                  backgroundColor: "white",
                  borderRadius: "50px",
                  boxShadow: 2
                }}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton color="primary" onClick={handleSearch}>
                        <SearchIcon />
                      </IconButton>
                    </InputAdornment>
                  )
                }}
              />
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      <Box sx={{ p: 4 }}>
      <Grid container spacing={3} justifyContent="center">
  {products.map((product) => (
    <Grid
      item
      xs={12}
      sm={6}
      md={4} // ✅ This makes exactly 3 per row on desktop
      key={product.id}
      ref={(el) => (productRefs.current[product.id] = el)}
    >
      <Card
        sx={{
          textAlign: "center",
          p: 2,
          borderRadius: "16px", 
          boxShadow: 3,         
          "&:hover": {          
            boxShadow: 6,
            transform: "scale(1.02)",
            transition: "0.3s ease"
          }
        }}
      >
        <CardMedia
          component="img"
          height="160"
          image={product.img}
          alt={product.name}
          sx={{ objectFit: "contain" }}
        />
        <CardContent>
          <Typography variant="subtitle1" fontWeight="bold">
            {product.name}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {product.desc}
          </Typography>
          <Typography variant="h6" color="primary">
            ₹{product.price}
          </Typography>
          {product.oldPrice && (
            <Typography
              variant="body2"
              sx={{ textDecoration: "line-through" }}
            >
              MRP ₹{product.oldPrice}
            </Typography>
          )}
          {product.discount && (
            <Typography variant="body2" color="success.main">
              {product.discount}
            </Typography>
          )}
        </CardContent>
        <CardActions sx={{ justifyContent: "center" }}>
          <Button variant="contained" sx={{ borderRadius: "20px" }}>
            Add
          </Button>
        </CardActions>
      </Card>
    </Grid>
  ))}
</Grid>

      </Box>
      
      <footer className="bg-dark text-light text-center py-3 mt-auto">
          © 2025 MediStore. All rights reserved.
        </footer>
    </Box>
    
  );
}

export default Post;
