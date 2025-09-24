import { Card, CardMedia, CardContent, Typography, CardActions, Button } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../store/cartSlice';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';


export default function ProductCard({ product }) {
    const dispatch = useDispatch();
    return (
        <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <CardMedia component="img" image={product.image} alt={product.title} sx={{ height: 200, objectFit: 'contain', bgcolor: '#f5f5f5' }} />
            <CardContent sx={{ flexGrow: 1 }}>
                <Typography variant="subtitle1" gutterBottom>{product.title}</Typography>
                <Typography variant="body2" color="text.secondary">{product.price ? product.price + ' ₫' : ''}</Typography>
            </CardContent>
            <CardActions sx={{ justifyContent: 'space-between' }}>
                <Button size="small" component={RouterLink} to={`/product/${product.id}`}>View</Button>
                <Button size="small" variant="contained" onClick={() => dispatch(addToCart(product))} startIcon={<AddShoppingCartIcon />}>Add</Button>
            </CardActions>
        </Card>
    );
}