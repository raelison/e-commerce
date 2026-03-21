import React from 'react';
import { Container, Title, Text, Button, Group } from '@mantine/core';
import { Illustration } from './Illustration';
import classes from './Erreur.module.css';
import { Link } from 'react-router-dom';
const Error = () => {
    return (
        <>
             <Container className={classes.root}>
                <div className={classes.inner}>
                    <Illustration className={classes.image} />
                    <div className={classes.content}>
                    <Title className={classes.title}>Nothing to see here</Title>
                    
                    <Group justify="center" className={classes.btn}>
                        <Button size="md">
                            <Link to={'/acceuil'} >Retour à la page d'acceuil </Link>
                        </Button>
                    </Group>
                    </div>
                </div>
             </Container>
        </>
    );
};

export default Error;