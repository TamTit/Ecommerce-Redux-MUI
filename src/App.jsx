import { useMemo, useState } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import Checkout from './pages/Checkout';
import Login from './pages/Login';
import Header, { ThemeContext } from './components/Header';
import CartDrawer from './components/CartDrawer';
import PrivateRoute from './components/PrivateRoute';


export default function App() {
    const [dark, setDark] = useState(false);
    const [cartOpen, setCartOpen] = useState(false);
    const theme = useMemo(() => createTheme({ palette: { mode: dark ? 'dark' : 'light' } }), [dark]);
    const navigate = useNavigate();


    return (
        <ThemeContext.Provider value={{ toggle: () => setDark((d) => !d) }}>
            <ThemeProvider theme={theme}>
                <CssBaseline />
                <Header onOpenCart={() => setCartOpen(true)} />
                <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} navigate={navigate} />
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/product/:id" element={<ProductDetail />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/checkout" element={<PrivateRoute><Checkout /></PrivateRoute>} />
                </Routes>
            </ThemeProvider>
        </ThemeContext.Provider>
    );
}