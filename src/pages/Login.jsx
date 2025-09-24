import  { useState } from 'react';
import { Container, Box, TextField, Button, Typography } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { login } from '../store/authSlice';
import { Navigate } from 'react-router-dom';


export default function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const dispatch = useDispatch();
    const { token, status } = useSelector((s) => s.auth);


    if (token) return <Navigate to="/" replace />;


    const submit = (e) => {
        e.preventDefault();
        dispatch(login({ username, password }));
    };


    return (
        <Container sx={{ py: 6 }}>
            <Box component="form" sx={{ maxWidth: 420, display: 'grid', gap: 2 }} onSubmit={submit}>
                <Typography variant="h5">Login</Typography>
                <TextField label="Username" value={username} onChange={(e) => setUsername(e.target.value)} required />
                <TextField label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                <Button type="submit" variant="contained">{status === 'loading' ? 'Signing...' : 'Sign in'}</Button>
            </Box>
        </Container>
    );
}