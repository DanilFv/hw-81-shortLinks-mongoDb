import * as React from 'react';
import {useState} from 'react';
import {Button, Grid, TextField, Typography} from '@mui/material';

interface Props {
    isLoading: boolean;
    onSubmit: (url: string) => void;
}


const Form: React.FC<Props> = ({isLoading, onSubmit}) => {
    const [form, setForm] = useState<string>('');

    const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm(e.target.value);
    }

    const onSubmitClick = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (form.trim()) {
            onSubmit(form);
            setForm('');
        }
    }

    return (
        <>
            <Typography variant="h3" component="h3" sx={{ fontWeight: 'bold', mb: 4, mt: 6 }}>
                Shorten your link!
            </Typography>
            <form onSubmit={onSubmitClick}>
                <Grid container direction='column' alignItems='center' spacing={2}>
                    <Grid size={12}>
                        <TextField
                            label="Enter your link"
                            fullWidth
                            name="url"
                            value={form}
                            onChange={onInputChange}
                            disabled={isLoading}
                            required={true}
                        />
                    </Grid>

                    <Grid size={12}>
                        <Button type='submit' variant="contained" color="primary" loading={isLoading} loadingPosition='center'>
                            Short link
                        </Button>
                    </Grid>
                </Grid>
            </form>
        </>

    );
};

export default Form;