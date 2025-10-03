import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "../store";
import {
  fetchItems,
  deleteItem,
  setFilters,
  clearFilters,
} from "../store/slices/dataSlice";
import {
  Box,
  Typography,
  Button,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  IconButton,
  CircularProgress,
  Alert,
  Card,
  CardContent,
} from "@mui/material";
import {
  Edit as EditIcon,
  Delete as DeleteIcon,
  Add as AddIcon,
} from "@mui/icons-material";

const DataList: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { items, loading, error, filters } = useSelector(
    (state: RootState) => state.data
  );

  useEffect(() => {
    dispatch(fetchItems());
  }, [dispatch]);

  const filteredItems = items.filter((item: any) => {
    const matchesStatus =
      filters.status === "all" || item.status === filters.status;
    const matchesSearch =
      item.title.toLowerCase().includes(filters.search.toLowerCase()) ||
      item.description.toLowerCase().includes(filters.search.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const handleFilterChange = (field: string, value: string) => {
    dispatch(setFilters({ [field]: value }));
  };

  const handleDelete = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this item?")) {
      try {
        await dispatch(deleteItem(id)).unwrap();
      } catch (error) {
        console.error("Failed to delete item:", error);
      }
    }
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
        Error loading data: {error}
      </Alert>
    );
  }

  return (
    <Box>
      <Box
        display='flex'
        justifyContent='space-between'
        alignItems='center'
        mb={3}
      >
        <Typography variant='h4'>Data Management</Typography>
        <Button
          component={Link}
          to='/data/new'
          variant='contained'
          startIcon={<AddIcon />}
        >
          Add New Item
        </Button>
      </Box>

      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Box display='flex' gap={2} alignItems='center' flexWrap='wrap'>
            <TextField
              label='Search'
              variant='outlined'
              size='small'
              value={filters.search}
              onChange={(e: any) =>
                handleFilterChange("search", e.target.value)
              }
              sx={{ minWidth: 200 }}
            />
            <FormControl size='small' sx={{ minWidth: 120 }}>
              <InputLabel>Status</InputLabel>
              <Select
                value={filters.status}
                label='Status'
                onChange={(e: any) =>
                  handleFilterChange("status", e.target.value)
                }
              >
                <MenuItem value='all'>All Status</MenuItem>
                <MenuItem value='active'>Active</MenuItem>
                <MenuItem value='inactive'>Inactive</MenuItem>
                <MenuItem value='pending'>Pending</MenuItem>
              </Select>
            </FormControl>
            <Button variant='outlined' onClick={() => dispatch(clearFilters())}>
              Clear Filters
            </Button>
          </Box>
        </CardContent>
      </Card>

      <Typography variant='body2' color='textSecondary' sx={{ mb: 2 }}>
        Showing {filteredItems.length} of {items.length} items
      </Typography>

      {filteredItems.length === 0 ? (
        <Card>
          <CardContent sx={{ textAlign: "center", py: 4 }}>
            <Typography variant='body1' color='textSecondary' paragraph>
              No items found matching your criteria.
            </Typography>
            <Button
              component={Link}
              to='/data/new'
              variant='contained'
              startIcon={<AddIcon />}
            >
              Create First Item
            </Button>
          </CardContent>
        </Card>
      ) : (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Title</TableCell>
                <TableCell>Description</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Created</TableCell>
                <TableCell align='right'>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredItems.map((item: any) => (
                <TableRow key={item.id}>
                  <TableCell>
                    <Link
                      to={`/data/${item.id}/edit`}
                      style={{ textDecoration: "none", color: "inherit" }}
                    >
                      {item.title}
                    </Link>
                  </TableCell>
                  <TableCell>
                    {item.description.length > 100
                      ? `${item.description.substring(0, 100)}...`
                      : item.description}
                  </TableCell>
                  <TableCell>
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
                  </TableCell>
                  <TableCell>
                    {new Date(item.createdAt).toLocaleDateString()}
                  </TableCell>
                  <TableCell align='right'>
                    <IconButton
                      component={Link}
                      to={`/data/${item.id}/edit`}
                      size='small'
                    >
                      <EditIcon />
                    </IconButton>
                    <IconButton
                      onClick={() => handleDelete(item.id)}
                      size='small'
                      color='error'
                    >
                      <DeleteIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Box>
  );
};

export default DataList;
