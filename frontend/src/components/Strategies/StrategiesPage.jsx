import React, { useState, useEffect } from 'react';
import { DataGrid } from '@mui/x-data-grid';
import { fetchStrategies, deleteStrategy } from '../../services/strategiesService';
import StrategyFormDialog from './StrategyFormDialog';
import { Button, Select, MenuItem } from '@mui/material';

export default function StrategiesPage(){
  const [data, setData] = useState([]);
  const [page, setPage] = useState(0); // DataGrid uses zero-based
  const [pageSize, setPageSize] = useState(10);
  const [total, setTotal] = useState(0);
  const [statusFilter, setStatusFilter] = useState('');
  const [loading, setLoading] = useState(false);
  const [openForm, setOpenForm] = useState(false);
  const [editRow, setEditRow] = useState(null);

  const load = async (p = page, status = statusFilter) => {
  setLoading(true);
  const resp = await fetchStrategies({ page: p + 1, status: status || undefined });
  const rows = resp.data.map((s) => ({
    id: s.id || s._id,
    name: s.name,
    status: s.status,
    updated_at: s.updated_at
  }));

  setData(rows);
  setTotal(resp.total);
  setLoading(false);
};


  useEffect(() => { load(0); setPage(0); }, [statusFilter]);

  return (
    <div>
      <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
        <Select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
          <MenuItem value=''>All</MenuItem>
          <MenuItem value='Active'>Active</MenuItem>
          <MenuItem value='Paused'>Paused</MenuItem>
          <MenuItem value='Disabled'>Disabled</MenuItem>
        </Select>
        <Button variant="contained" onClick={() => { setEditRow(null); setOpenForm(true); }}>Add Strategy</Button>
      </div>

      <div style={{ height: 500 }}>
        <DataGrid
          rows={data}
          rowCount={total}
          page={page}
          pageSize={pageSize}
          paginationMode="server"
          onPageChange={(p) => { setPage(p); load(p); }}
          onPageSizeChange={(ps) => { setPageSize(ps); load(page, statusFilter); }}
          columns={[
            { field: 'id', headerName: 'ID', width: 200 },
            { field: 'name', headerName: 'Name', width: 300 },
            { field: 'status', headerName: 'Status', width: 150 },
            { field: 'updated_at', headerName: 'Updated At', width: 200 },
            { field: 'actions', headerName: 'Actions', width: 200, renderCell: (params) => (
              <>
                <Button onClick={() => { setEditRow(params.row); setOpenForm(true); }}>Edit</Button>
                <Button onClick={async () => {
                  if(window.confirm('Delete strategy?')) {
                    await deleteStrategy(params.row.id);
                    load(page, statusFilter);
                  }
                }}>Delete</Button>
              </>
            ) }
          ]}
          loading={loading}
        />
      </div>

      <StrategyFormDialog
        open={openForm}
        onClose={() => setOpenForm(false)}
        initialData={editRow}
        onSaved={() => { setOpenForm(false); load(page, statusFilter); }}
      />
    </div>
  );
}
