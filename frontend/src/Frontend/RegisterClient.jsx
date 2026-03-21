/* eslint-disable react/no-unescaped-entities */
import * as React from 'react';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import CssBaseline from '@mui/material/CssBaseline';
import TextField from '@mui/material/TextField';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import Link from '@mui/material/Link';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
// import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import axios from 'axios';



const defaultTheme = createTheme();

export default function RegisterClient() {
    const [checked, setChecked] = React.useState(false);
    const [email, setEmail] = React.useState('');
    const [nomClient, setNomClient] = React.useState('');
    const [mdpClient, setMdpClient] = React.useState('');
    const [mdpClientConfirmation, setMdpClientConfirmation] = React.useState('');
    const [emailError, setEmailError] = React.useState('');
    const [nomClientError, setNomClientError] = React.useState('');
    const [mdpClientError, setMdpClientError] = React.useState('');
    const [mdpClientErrorConfirmation, setMdpClientErrorConfirmation] = React.useState('');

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

    const validateNomClient = (value) => {
        const nomRegex = /^[A-Za-zÀ-ÿ\s]+$/;
        if (value === '') {
            setNomClientError('');
        } else if (!nomRegex.test(value)) {
            setNomClientError('Nom d\'utilisateur invalide');
        } else {
            setNomClientError('');
        }
    };

    const validateMdpClient = (value) => {
        const mdpRegex = /^(?=.*[a-z\s])(?=.*[A-Z\s])(?=.*\d)(?=.*[@$!%*?&\s])[A-Za-z\d@$!%*?&\s]{8,}$/;
        if (value === '') {
            setMdpClientError('');
        } else if (!mdpRegex.test(value)) {
            setMdpClientError('Le mot de passe doit contenir au moins 8 caractères, dont une majuscule, une minuscule, un chiffre et un caractère spécial');
        } else {
            setMdpClientError('');
        }
    };

    const validateMdpClientConfirmation = (value) => {
        const mdpRegex = /^(?=.*[a-z\s])(?=.*[A-Z\s])(?=.*\d)(?=.*[@$!%*?&\s])[A-Za-z\d@$!%*?&\s]{8,}$/;
        if (value === '') {
            setMdpClientErrorConfirmation('');
        } else if (!mdpRegex.test(value)) {
            setMdpClientErrorConfirmation('Le mot de passe doit contenir au moins 8 caractères, dont une majuscule, une minuscule, un chiffre et un caractère spécial');
        } else {
            setMdpClientErrorConfirmation('');
        }
    };

    const handleEmailChange = (e) => {
        setEmail(e.target.value);
        validateEmail(e.target.value);
    };

    const handleNomClientChange = (e) => {
        setNomClient(e.target.value);
        validateNomClient(e.target.value);
    };

    const handleMdpClientChange = (e) => {
        setMdpClient(e.target.value);
        validateMdpClient(e.target.value);
    };

    const handleMdpClientConfirmationChange = (e) => {
        setMdpClientConfirmation(e.target.value);
        validateMdpClientConfirmation(e.target.value);
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        validateEmail(email);
        validateNomClient(nomClient);
        validateMdpClient(mdpClient);
        validateMdpClientConfirmation(mdpClientConfirmation)

        if (emailError || nomClientError || mdpClientError || mdpClientErrorConfirmation) {
            return;
        }

        try {
            if( mdpClient === mdpClientConfirmation ){

            // const response = await axios.post('http://localhost:2000/insertClient', { nom_client: nomClient, email, mdp_client: mdpClient });
            // if (response.data.Message === 'Ok') {
            //     console.log('Ajouté avec succès !');
            //     window.location.href = '/login-client';
            // } else {
            //     console.log('Erreur');
            // }
            console.log('Tout est pret !');
            }else{
                console.log('Tsy mety')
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
                        marginTop: '15%',
                        marginBottom : '15%',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                    }}
                >
                    <Avatar sx={{ m: 1, bgcolor: 'secondary.main' }}>
                        {/* <LockOutlinedIcon /> */}
                    </Avatar>
                    <Typography component="h1" variant="h5">
                        Création d'un compte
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
                            id="nom_client"
                            label="Nom d'utilisateur"
                            name="nom_client"
                            autoComplete="nom_client"
                            value={nomClient}
                            onChange={handleNomClientChange}
                            error={!!nomClientError}
                            helperText={nomClientError}
                        />
                        <TextField
                            margin="normal"
                            required
                            fullWidth
                            name="mdp_clients"
                            label="Mot de passe"
                            type={checked ? "text" : "password"}
                            id="mdp_clients"
                            autoComplete="current-password"
                            value={mdpClient}
                            onChange={handleMdpClientChange}
                            error={!!mdpClientError}
                            helperText={mdpClientError}
                        />
                        <TextField
                            margin="normal"
                            required
                            fullWidth
                            name="mdp_client_confirmation"
                            label="Validation de mot de passe"
                            type={checked ? "text" : "password"}
                            id="mdp_client_confirmation"
                            autoComplete="current-password"
                            value={mdpClientConfirmation}
                            onChange={handleMdpClientConfirmationChange}
                            error={!!mdpClientErrorConfirmation}
                            helperText={mdpClientErrorConfirmation}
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
                            Créer
                        </Button>
                    </Box>
                </Box>
                {/* <Copyright sx={{ mt: 8, mb: 4 }} /> */}
            </Container>
        </ThemeProvider>
    );
}