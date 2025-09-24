import  { useEffect, useState } from 'react';
import { Container, Grid, TextField, Select, MenuItem, InputLabel, FormControl, Box, Typography } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { loadProducts } from '../store/productsSlice';
import ProductCard from '../components/ProductCard';


export default function Home() {
    const dispatch = useDispatch();
    const { items, status } = useSelector((s) => s.products);
    const [query, setQuery] = useState('');
    const [category, setCategory] = useState('all');


    useEffect(() => { if (status === 'idle') dispatch(loadProducts()); }, [status, dispatch]);


    // derive categories
    const categories = Array.from(new Set(items.map((i) => i.category).filter(Boolean)));


    const filtered = items.filter((p) => {
        if (category !== 'all' && p.category !== category) return false;
        if (query && !p.title.toLowerCase().includes(query.toLowerCase())) return false;
        return true;
    });


    return (
        <Container sx={{ py: 4 }}>
            <Typography variant="h4" gutterBottom>Products</Typography>
            <Box sx={{ display: 'flex', gap: 2, mb: 2, flexWrap: 'wrap' }}>
                <TextField label="Search" value={query} onChange={(e) => setQuery(e.target.value)} />
                <FormControl sx={{ minWidth: 160 }}>
                    <InputLabel>Category</InputLabel>
                    <Select value={category} label="Category" onChange={(e) => setCategory(e.target.value)}>
                        <MenuItem value="all">All</MenuItem>
                        {categories.map((c) => <MenuItem key={c} value={c}>{c}</MenuItem>)}
                    </Select>
                </FormControl>
            </Box>


            <Grid container spacing={3}>
                {filtered.map((p) => (
                    <Grid item xs={12} sm={6} md={4} key={p.id}>
                        <ProductCard product={p} />
                    </Grid>
                ))}
            </Grid>
        </Container>
    );
}