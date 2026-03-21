import * as React from 'react';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import CssBaseline from '@mui/material/CssBaseline';
import TextField from '@mui/material/TextField';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
// import Link from '@mui/material/Link';
import { Link } from 'react-router-dom';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import axios from 'axios';
import { FormControl, InputLabel, MenuItem, Select } from '@mui/material';

function Copyright(props) {
    return (
        <Typography variant="body2" color="text.secondary" align="center" {...props}>
            {'Copyright © '}
            <Link color="inherit" href="https://mui.com/">
                Your Website
            </Link>{' '}
            {new Date().getFullYear()}
            {'.'}
        </Typography>
    );
}

const defaultTheme = createTheme();

export default function LoginClient() {
    const [checked, setChecked] = React.useState(false);
    const [email, setEmail] = React.useState('');
    const [mdp, setMdp] = React.useState('');
    const [emailError, setEmailError] = React.useState('');
    const [mdpError, setMdpError] = React.useState('');

    const handleChange = (event) => {
        setChecked(event.target.checked);
    };

    const validateEmail = (value) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (value === '') {
            setEmailError('');
        } else if (!emailRegex.test(value)) {
            setEmailError('Email invalide');
        } else {
            setEmailError('');
        }
    };

    const validateMdp = (value) => {
        if (value === '') {
            setMdpError('');
        } else {
            setMdpError('');
        }
    };

    const handleEmailChange = (e) => {
        setEmail(e.target.value);
        validateEmail(e.target.value);
    };

    const handleMdpChange = (e) => {
        setMdp(e.target.value);
        validateMdp(e.target.value);
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        validateEmail(email);
        validateMdp(mdp);
        // console.log(email)
        // console.log(mdp)

        if (emailError || mdpError) {
            return;
        }

        try {
            const response = await axios.post('http://localhost:2000/verifyClient', { email, mdp });
            // if (response.data.message === 'Client non trouvé') {
            //     console.log('Non trouvé');
            // } else {
            //     const token = response.data.token;
            //     const id = response.data.id;
            //     const nom = response.data.nom;
            //     // window.location.href = '/client';
            //     console.log('Tout est pret');
            // }
            const { token } = response.data
            const { idclient, nom } = response.data
            if(token === null){
                console.log('Oups ! \nNon trouvé')
            }else{
                console.log('Trouvé')
                localStorage.setItem('idclient', idclient)
                localStorage.setItem('nom', nom)
                window.location.href = '/client';
            }
        } catch (error) {
            console.error("There was an error!", error);
        }
    };

    return (
        <ThemeProvider theme={defaultTheme}>
            <Container component="main" maxWidth="xs">
                <CssBaseline />
                <Box
                    sx={{
                        marginTop: '25%',
                        marginBottom : '25%',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                    }}
                >
                    <Avatar sx={{ m: 1, bgcolor: 'secondary.main' }}>
                        {/* <LockOutlinedIcon /> */}
                    </Avatar>
                    <Typography component="h1" variant="h5">
                        Se connecter
                    </Typography>
                    <Box component="form" onSubmit={handleSubmit} noValidate sx={{ mt: 1 }}>
                        <TextField
                            margin="normal"
                            required
                            fullWidth
                            id="email"
                            label="Adresse Email"
                            name="email"
                            autoComplete="email"
                            autoFocus
                            value={email}
                            onChange={handleEmailChange}
                            error={!!emailError}
                            helperText={emailError}
                        />
                        <TextField
                            margin="normal"
                            required
                            fullWidth
                            name="mdp"
                            label="Mot de passe"
                            type={checked ? "text" : "password"}
                            id="password"
                            autoComplete="current-password"
                            value={mdp}
                            onChange={handleMdpChange}
                            error={!!mdpError}
                            helperText={mdpError}
                        />
                        <FormControlLabel
                            control={
                                <Checkbox
                                    checked={checked}
                                    onChange={handleChange}
                                    inputProps={{ 'aria-label': 'primary checkbox' }}
                                />
                            }
                            label="Voir le mot de passe"
                        />
                        <Button
                            type="submit"
                            fullWidth
                            variant="contained"
                            sx={{ mt: 3, mb: 2 }}
                        >
                            Se connecter
                        </Button>
                        <Grid container>
                            <Grid item xs>
                            </Grid>
                            <Grid item>
                                <Link to={'/register-client'} variant="body2" style={{ textDecoration: 'none' }}>
                                    {"Créer un compte ici"}
                                </Link>
                            </Grid>
                        </Grid>
                    </Box>
                </Box>
                {/* <FormControl sx={{ minWidth : 120, maxWidth : 300 }}>
                    <Select
                        labelId='demo'
                        id='demo'
                        value={10}
                    >
                        <MenuItem selected={true} value={10}>Selected</MenuItem>
                        <MenuItem value={101}>Ten</MenuItem>
                        <MenuItem value={102}>Ten</MenuItem>
                        <MenuItem value={103}>Ten</MenuItem>
                    </Select>
                </FormControl> */}
                {/* <Copyright sx={{ mt: 8, mb: 4 }} /> */}
            </Container>
        </ThemeProvider>
    );
}