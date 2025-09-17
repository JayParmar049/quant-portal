import React, { useEffect } from 'react';
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField, MenuItem } from '@mui/material';
import { useForm, Controller } from 'react-hook-form';
import { createStrategy, updateStrategy } from '../../services/strategiesService';

export default function StrategyFormDialog({ open, onClose, initialData, onSaved }) {
  const { control, handleSubmit, reset } = useForm({ defaultValues: { name: '', description: '', status: 'Active' }});

  useEffect(() => {
    if(initialData) reset(initialData);
    else reset({ name: '', description: '', status: 'Active' });
  }, [initialData, reset]);

  const onSubmit = async (vals) => {
    if(initialData?.id) await updateStrategy(initialData.id, vals);
    else await createStrategy(vals);
    onSaved();
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>{initialData ? 'Edit' : 'Add'} Strategy</DialogTitle>
      <DialogContent>
        <form id="strategy-form" onSubmit={handleSubmit(onSubmit)}>
          <Controller name="name" control={control} rules={{ required: 'Name required' }} render={({ field, fieldState }) =>
            <TextField {...field} label="Name" fullWidth margin="normal" error={!!fieldState.error} helperText={fieldState.error?.message} />
          }/>
          <Controller name="description" control={control} render={({ field }) =>
            <TextField {...field} label="Description" fullWidth margin="normal" multiline rows={3}/>
          }/>
          <Controller name="status" control={control} render={({ field }) =>
            <TextField {...field} label="Status" select margin="normal" fullWidth>
              <MenuItem value="Active">Active</MenuItem>
              <MenuItem value="Paused">Paused</MenuItem>
              <MenuItem value="Disabled">Disabled</MenuItem>
            </TextField>
          }/>
        </form>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button type="submit" form="strategy-form" variant="contained">Save</Button>
      </DialogActions>
    </Dialog>
  );
}
