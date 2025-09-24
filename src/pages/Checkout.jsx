import { Container, Typography, TextField, Button, Box } from '@mui/material';
import { useSelector, useDispatch } from 'react-redux';
import { clearCart } from '../store/cartSlice';
import { formatVND } from '../utils/format';


export default function Checkout() {
    const items = Object.values(useSelector((s) => s.cart.items));
    const total = items.reduce((s, it) => s + (it.product.price || 0) * it.qty, 0);
    const dispatch = useDispatch();


    const handleSubmit = (e) => {
        e.preventDefault();
        // Mock checkout: show alert and clear cart
        alert('Checkout mock — total: ' + formatVND(total));
        dispatch(clearCart());
    };


    return (
        <Container sx={{ py: 4 }}>
            <Typography variant="h4" gutterBottom>Checkout</Typography>
            <Box component="form" onSubmit={handleSubmit} sx={{ display: 'grid', gap: 2, maxWidth: 560 }}>
                <TextField label="Full name" required />
                <TextField label="Address" required />
                <TextField label="Card number" required />
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Typography variant="subtitle1">Total: {formatVND(total)}</Typography>
                    <Button type="submit" variant="contained">Pay</Button>
                </Box>
            </Box>
        </Container>
    );
}