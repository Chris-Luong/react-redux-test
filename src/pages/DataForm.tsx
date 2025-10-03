import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../store";
import { createItem, updateItem, fetchItems } from "../store/slices/dataSlice";
import {
  Box,
  Typography,
  TextField,
  Button,
  Card,
  CardContent,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Alert,
  CircularProgress,
  Grid,
} from "@mui/material";

const DataForm: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const isEdit = Boolean(id);
  const { items, loading, error } = useSelector(
    (state: RootState) => state.data
  );

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    status: "active" as "active" | "inactive" | "pending",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isEdit && id) {
      const item = items.find((item) => item.id === id);
      if (item) {
        setFormData({
          title: item.title,
          description: item.description,
          status: item.status,
        });
      } else {
        // If item not found in store, fetch all items
        dispatch(fetchItems());
      }
    }
  }, [isEdit, id, items, dispatch]);

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.title.trim()) {
      newErrors.title = "Title is required";
    }

    if (!formData.description.trim()) {
      newErrors.description = "Description is required";
    }

    if (formData.title.length > 100) {
      newErrors.title = "Title must be less than 100 characters";
    }

    if (formData.description.length > 500) {
      newErrors.description = "Description must be less than 500 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      if (isEdit && id) {
        const existingItem = items.find((item) => item.id === id);
        if (existingItem) {
          await dispatch(
            updateItem({
              ...existingItem,
              ...formData,
              updatedAt: new Date().toISOString(),
            })
          ).unwrap();
        }
      } else {
        await dispatch(
          createItem({
            ...formData,
            id: Date.now().toString(),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          })
        ).unwrap();
      }

      navigate("/data");
    } catch (error) {
      console.error("Failed to save item:", error);
      setErrors({ submit: "Failed to save item. Please try again." });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    navigate("/data");
  };

  if (loading) {
    return (
      <Box display='flex' justifyContent='center' p={4}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant='h4' gutterBottom>
        {isEdit ? "Edit Item" : "Create New Item"}
      </Typography>

      <Card>
        <CardContent>
          <form onSubmit={handleSubmit}>
            {errors.submit && (
              <Alert severity='error' sx={{ mb: 2 }}>
                {errors.submit}
              </Alert>
            )}

            <Grid container spacing={3}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label='Title'
                  name='title'
                  value={formData.title}
                  onChange={handleInputChange}
                  error={!!errors.title}
                  helperText={errors.title || `${formData.title.length}/100`}
                  inputProps={{ maxLength: 100 }}
                />
              </Grid>

              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label='Description'
                  name='description'
                  multiline
                  rows={4}
                  value={formData.description}
                  onChange={handleInputChange}
                  error={!!errors.description}
                  helperText={
                    errors.description || `${formData.description.length}/500`
                  }
                  inputProps={{ maxLength: 500 }}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <FormControl fullWidth>
                  <InputLabel>Status</InputLabel>
                  <Select
                    name='status'
                    value={formData.status}
                    label='Status'
                    onChange={handleInputChange}
                  >
                    <MenuItem value='active'>Active</MenuItem>
                    <MenuItem value='inactive'>Inactive</MenuItem>
                    <MenuItem value='pending'>Pending</MenuItem>
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={12}>
                <Box display='flex' gap={2} justifyContent='flex-end'>
                  <Button
                    variant='outlined'
                    onClick={handleCancel}
                    disabled={isSubmitting}
                  >
                    Cancel
                  </Button>
                  <Button
                    type='submit'
                    variant='contained'
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Saving..." : isEdit ? "Update" : "Create"}
                  </Button>
                </Box>
              </Grid>
            </Grid>
          </form>
        </CardContent>
      </Card>
    </Box>
  );
};

export default DataForm;
