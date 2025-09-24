
import { Drawer, Box, Typography, IconButton, List, ListItem, ListItemText, Divider, Button } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { useSelector, useDispatch } from 'react-redux';
import { setQuantity, removeFromCart, clearCart } from '../store/cartSlice';
import { formatVND } from '../utils/format';


export default function CartDrawer({ open, onClose, navigate }) {
    const items = useSelector((s) => s.cart.items);
    const entries = Object.values(items);
    const dispatch = useDispatch();
    const total = entries.reduce((s, it) => s + (it.product.price || 0) * it.qty, 0);


    return (
        <Drawer anchor="right" open={open} onClose={onClose}>
            <Box sx={{ width: { xs: 300, sm: 420 }, p: 2 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Typography variant="h6">Giỏ hàng</Typography>
                    <IconButton onClick={onClose}><CloseIcon /></IconButton>
                </Box>
                <Divider sx={{ my: 1 }} />
                {entries.length === 0 ? (
                    <Typography>Giỏ hàng trống</Typography>
                ) : (
                    <List>
                        {entries.map((it) => (
                            <ListItem key={String(it.product.id)}>
                                <img src={it.product.image} alt="" style={{ width: 64, height: 64, objectFit: 'cover', marginRight: 8 }} />
                                <ListItemText primary={it.product.title} secondary={`${formatVND((it.product.price || 0) * it.qty)} · qty: ${it.qty}`} />
                                <Box>
                                    <Button onClick={() => dispatch(setQuantity({ id: it.product.id, qty: it.qty - 1 }))}>-</Button>
                                    <Button onClick={() => dispatch(setQuantity({ id: it.product.id, qty: it.qty + 1 }))}>+</Button>
                                    <Button onClick={() => dispatch(removeFromCart(it.product.id))}>Remove</Button>
                                </Box>
                            </ListItem>
                        ))}
                    </List>
                )}
                <Divider sx={{ my: 1 }} />
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Typography>Tổng</Typography>
                    <Typography>{formatVND(total)}</Typography>
                </Box>
                <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
                    <Button fullWidth variant="contained" disabled={entries.length === 0} onClick={() => { onClose(); navigate('/checkout'); }}>Checkout</Button>
                    <Button fullWidth variant="outlined" onClick={() => dispatch(clearCart())}>Clear</Button>
                </Box>
            </Box>
        </Drawer>
    );
}