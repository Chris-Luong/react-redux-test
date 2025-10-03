import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "../store";
import { fetchItems } from "../store/slices/dataSlice";
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
  CircularProgress,
  Alert,
  Link,
} from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

const Dashboard: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { items, loading, error } = useSelector(
    (state: RootState) => state.data
  );

  useEffect(() => {
    dispatch(fetchItems());
  }, [dispatch]);

  const stats = {
    total: items.length,
    active: items.filter((item: any) => item.status === "active").length,
    inactive: items.filter((item: any) => item.status === "inactive").length,
    pending: items.filter((item: any) => item.status === "pending").length,
  };

  if (loading) {
    return (
      <Box display='flex' justifyContent='center' p={4}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Alert severity='error' sx={{ m: 2 }}>
        Error loading dashboard data: {error}
      </Alert>
    );
  }

  return (
    <Box>
      <Typography variant='h4' gutterBottom>
        Dashboard
      </Typography>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color='textSecondary' gutterBottom>
                Total Items
              </Typography>
              <Typography variant='h4'>{stats.total}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color='textSecondary' gutterBottom>
                Active
              </Typography>
              <Typography variant='h4' color='success.main'>
                {stats.active}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color='textSecondary' gutterBottom>
                Inactive
              </Typography>
              <Typography variant='h4' color='warning.main'>
                {stats.inactive}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color='textSecondary' gutterBottom>
                Pending
              </Typography>
              <Typography variant='h4' color='info.main'>
                {stats.pending}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Card>
        <CardContent>
          <Typography variant='h5' gutterBottom>
            Recent Items
          </Typography>
          {items.length === 0 ? (
            <Box textAlign='center' py={4}>
              <Typography variant='body1' color='textSecondary'>
                No items found.{" "}
                <Link component={RouterLink} to='/data/new'>
                  Create your first item
                </Link>
              </Typography>
            </Box>
          ) : (
            <Grid container spacing={2}>
              {items.slice(0, 5).map((item: any) => (
                <Grid item xs={12} key={item.id}>
                  <Card variant='outlined'>
                    <CardContent>
                      <Box
                        display='flex'
                        justifyContent='space-between'
                        alignItems='flex-start'
                        mb={1}
                      >
                        <Typography variant='h6' component='div'>
                          {item.title}
                        </Typography>
                        <Chip
                          label={item.status}
                          color={
                            item.status === "active"
                              ? "success"
                              : item.status === "inactive"
                              ? "warning"
                              : "info"
                          }
                          size='small'
                        />
                      </Box>
                      <Typography
                        variant='body2'
                        color='textSecondary'
                        paragraph
                      >
                        {item.description}
                      </Typography>
                      <Typography variant='caption' color='textSecondary'>
                        Created: {new Date(item.createdAt).toLocaleDateString()}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          )}
        </CardContent>
      </Card>
    </Box>
  );
};

export default Dashboard;
