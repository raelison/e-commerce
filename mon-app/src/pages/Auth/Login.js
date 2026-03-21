
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { accountService } from '../../_services/account.service';
import {
    Paper,
    TextInput,
    PasswordInput,
    Checkbox,
    Button,
    Title,
    Text,
  } from '@mantine/core';
  import classes from './login.module.css';



const Login = () => {
    let navigate = useNavigate();

    const [login, setlogin] = useState({
        email:'s@gmail.com',
        password:'Qwe:1234'
    });

    const onChange = (e) =>{
        setlogin({
            ...login,
            [e.target.name]: e.target.value
        })

    };

    const onSubmit = (e) =>{
        e.preventDefault();

        accountService.connexion(login)
             .then(res => {
                console.log(res);
                accountService.saveToken(res.data.access_token)
                navigate('/admin')
            })
             .catch(err => console.log(err))
        console.log(login)
    };

    return (
        <div>
            <form onSubmit={onSubmit}>
                <div>
                    <label htmlFor='email'>email</label>
                    <input type='text' name='email' value={login.email} onChange={onChange}/>
                </div>
                <div>
                    <label htmlFor='password'>password</label>
                    <input type='text' name='password' value={login.password} onChange={onChange}/>
                </div>
                <button>Connecter</button>
            </form>
            <form>
            <div className={classes.wrapper}>
                <Paper className={classes.form} radius={0} p={30}>
                    <Title order={2} className={classes.title} ta="center" mt="md" mb={50}>
                    Welcome back to Mantine!
                    </Title>

                    <TextInput label="Email address" placeholder="hello@gmail.com" size="md" />
                    <PasswordInput label="Password" placeholder="Your password" mt="md" size="md" />
                    <Checkbox label="Keep me logged in" mt="xl" size="md" />
                    <Button fullWidth mt="xl" size="md">
                    Login
                    </Button>

                    <Text ta="center" mt="md">
                    Don&apos;t have an account?{' '}
                    <Button href="#" fw={700} onClick={(event) => event.preventDefault()}>
                        Register
                    </Button>
                    </Text>
                </Paper>
                </div>
            </form>
        </div>
    );
};

export default Login;