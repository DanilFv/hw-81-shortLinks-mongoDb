import './App.css';
import {Route, Routes} from 'react-router-dom';
import {Container, Typography} from '@mui/material';
import Home from './features/Home/Home.tsx';

const App = () => {


  return (
    <>
        <Container>
            <Routes>
                <Route path="/" element={(<Home />)} />

                <Route path="*" element={(<Typography variant='h5' component='h5' sx={{ textAlign: 'center', fontWeight: 'bold' }}>Not Found Page.</Typography>)} />
            </Routes>
        </Container>
    </>
  )
};

export default App
