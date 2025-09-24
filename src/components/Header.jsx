import  { useContext } from 'react';
import { AppBar, Toolbar, Typography, IconButton, Badge, Box, Switch } from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { useSelector } from 'react-redux';
import { Link as RouterLink } from 'react-router-dom';


const ThemeContext = React.createContext({ toggle: () => { } });
export const useThemeToggle = () => React.useContext(ThemeContext);


export default function Header({ onOpenCart }) {
    const cart = useSelector((s) => s.cart.items);
    const count = Object.values(cart).reduce((s, it) => s + it.qty, 0);
    const { toggle } = useThemeToggle();


    return (
        <AppBar position="sticky">
            <Toolbar>
                <Typography variant="h6" sx={{ flexGrow: 1 }} component={RouterLink} to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
                    ReactStore
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Switch onChange={toggle} />
                    <IconButton color="inherit" onClick={onOpenCart}>
                        <Badge badgeContent={count} color="secondary">
                            <ShoppingCartIcon />
                        </Badge>
                    </IconButton>
                </Box>
            </Toolbar>
        </AppBar>
    );
}


export { ThemeContext };