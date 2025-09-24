import  { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Container, Grid, Typography, Button } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { loadProductById } from '../store/productsSlice';
import { addToCart } from '../store/cartSlice';
import { formatVND } from '../utils/format';


export default function ProductDetail() {
    const { id } = useParams();
    const dispatch = useDispatch();
    const product = useSelector((s) => s.products.current);


    useEffect(() => { dispatch(loadProductById(id)); }, [id, dispatch]);


    if (!product) return <Container sx={{ p: 4 }}>Loading...</Container>;


    return (
        <Container sx={{ py: 4 }}>
            <Grid container spacing={4}>
                <Grid item xs={12} md={6}>
                    <img src={product.image} alt={product.title} style={{ width: '100%', maxHeight: 500, objectFit: 'contain' }} />
                </Grid>
                <Grid item xs={12} md={6}>
                    <Typography variant="h5" gutterBottom>{product.title}</Typography>
                    <Typography variant="h6" color="primary">{formatVND(product.price || 0)}</Typography>
                    <Typography sx={{ mt: 2 }}>{product.description}</Typography>
                    <Button variant="contained" sx={{ mt: 3 }} onClick={() => dispatch(addToCart(product))}>Add to cart</Button>
                </Grid>
            </Grid>
        </Container>
    );
}