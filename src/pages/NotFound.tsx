import React from "react";
import { Link } from "react-router-dom";
import { Box, Typography, Button, Card, CardContent } from "@mui/material";
import { Home as HomeIcon } from "@mui/icons-material";

const NotFound: React.FC = () => {
  return (
    <Box
      display='flex'
      justifyContent='center'
      alignItems='center'
      minHeight='50vh'
    >
      <Card>
        <CardContent sx={{ textAlign: "center", p: 4 }}>
          <Typography variant='h1' component='h1' gutterBottom>
            404
          </Typography>
          <Typography variant='h4' component='h2' gutterBottom>
            Page Not Found
          </Typography>
          <Typography variant='body1' color='textSecondary' paragraph>
            The page you're looking for doesn't exist.
          </Typography>
          <Button
            component={Link}
            to='/'
            variant='contained'
            startIcon={<HomeIcon />}
          >
            Go Home
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
};

export default NotFound;
