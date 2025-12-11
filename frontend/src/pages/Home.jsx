
import { Container, Typography, Paper} from '@mui/material';

const Home = () => {
  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography variant="h3" component="h1" gutterBottom>
          Welcome to DFramework Tutorial
        </Typography>
      </Paper>
    </Container>
  );
};

export default Home;
