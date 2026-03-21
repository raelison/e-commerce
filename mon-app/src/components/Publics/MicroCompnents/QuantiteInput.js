import React,{ useRef } from 'react';
import { NumberInput, Group, Button } from '@mantine/core';


const QuantiteInput = () => {
    
    const handlersRef = useRef(null);
    return (
        <>
            <NumberInput
                label="Click buttons to change value"
                placeholder="Click the buttons"
                handlersRef={handlersRef}
                step={2}
                min={1}
                defaultValue={1}
            />

            <Group mt="md" justify="center">
                <Button onClick={() => handlersRef.current?.decrement()} variant="default">
                Decrement by 2
                </Button>

                <Button onClick={() => handlersRef.current?.increment()} variant="default">
                Increment by 2
                </Button>
            </Group>
        </>
    );
};

export default QuantiteInput;


