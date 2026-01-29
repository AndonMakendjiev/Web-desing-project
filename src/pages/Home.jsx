import { usePosts } from '../hooks/usePosts.js';
import { 
  Card, CardContent, Typography, Grid, Container, 
  AppBar, Toolbar, Button, Box, CircularProgress, Chip
} from '@mui/material';
import { Link } from 'react-router-dom';
import { LibraryBooks } from '@mui/icons-material';

const Home = () => {
  const { data: posts, isLoading, error } = usePosts();

  if (isLoading) return (
    <Box className="flex justify-center items-center h-screen bg-gray-50">
      <CircularProgress size={60} thickness={4} />
    </Box>
  );

  return (
    <Box className="bg-[#b4eaff] min-h-screen pb-20">
    
      <AppBar position="sticky" elevation={0} className="bg-white border-b border-gray-300">
        <Toolbar className="max-w-7xl mx-auto w-full">
          <Typography variant="h6" className="font-black text-blue-600 flex items-center gap-2 grow">
            <span className="bg-blue-600 text-white p-1 rounded-lg"></span> 
            LIBRI-TECH
          </Typography>         
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" className="mt-12">
      
        <Box className="text-center mb-16 px-4">
          <Typography variant="h2" className="font-extrabold  text-slate-900 mb-4 tracking-tight">
            Твоята дигитална библиотека
          </Typography>
          <Typography variant="h6" className="text-slate-500 max-w-2xl mx-auto font-light leading-relaxed">
            Открий хиляди публикации и истории
          </Typography>
        </Box>

      
     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
  {posts?.map((post) => (
    <Card 
      key={post.id} 
      className="flex flex-col h-full border-none shadow-md hover:shadow-xl transition-all duration-300 rounded-2xl overflow-hidden bg-white"
    >
      
      <Box className="h-56 min-h-[224px] w-full">
        <img 
          src={`https://picsum.photos/seed/${post.id + 10}/600/400`} 
          alt="cover" 
          className="w-full h-full object-cover"
        />
      </Box>

      
      <CardContent className="flex flex-col flex-grow p-6">
        <Typography 
          variant="h6" 
          className="font-bold text-slate-800 mb-3 capitalize"
          sx={{
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            minHeight: '3.5rem', 
          }}
        >
          {post.title}
        </Typography>

        <Typography 
          variant="body2" 
          className="text-slate-500 mb-4"
          sx={{
            display: '-webkit-box',
            WebkitLineClamp: 3,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            minHeight: '4.5rem', 
          }}
        >
          {post.body}
        </Typography>

      
        <Box className="mt-auto">
          <Button 
            component={Link} 
            to={`/post/${post.id}`} 
            variant="contained" 
            fullWidth 
            className="bg-slate-900 hover:bg-blue-600 text-white py-3 rounded-xl font-bold shadow-none normal-case transition-colors"
          >
            Виж Детайли
          </Button>
        </Box>
      </CardContent>
    </Card>
  ))}
</div>
      </Container>
    </Box>
  );
};

export default Home;
