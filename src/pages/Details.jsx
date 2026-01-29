import { useParams, Link } from 'react-router-dom';
import { Typography, Button, Box, Chip } from '@mui/material';
import { usePosts } from '../hooks/usePosts.js';

const Details = () => {
  const { id } = useParams();
  const { data: posts, isLoading } = usePosts();
  const post = posts?.find(p => p.id === parseInt(id));

  if (isLoading) return (
    <Box className="h-screen w-full flex items-center justify-center bg-[#0f172a] text-white">
      <Typography variant="h4" className="animate-pulse">Loading Archive...</Typography>
    </Box>
  );

  return (
    <Box className="flex flex-col md:flex-row min-h-screen bg-[#ffffff]">
      
      {/* ЛЯВА ЧАСТ: Фиксирано изображение (Hero) */}
      <Box className="w-full md:w-1/2 h-[50vh] md:h-screen sticky top-0 overflow-hidden">
        <img 
          src={`https://picsum.photos/seed/${id}/1000/1500`} 
          alt="Cover" 
          className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
        />
        <div className="absolute inset-0 bg-blue-600/10 mix-blend-multiply" />
        
        {/* Бутон Назад - плаващ върху снимката */}
        <Link to="/" className="absolute top-8 left-8">
          <button className="bg-white/90 backdrop-blur px-6 py-2 rounded-full text-black font-bold text-sm hover:bg-black hover:text-white transition-all shadow-2xl">
            ← BACK TO INDEX
          </button>
        </Link>
      </Box>

      {/* ДЯСНА ЧАСТ: Съдържание (Scrollable) */}
      <Box className="w-full md:w-1/2 p-8 md:p-24 flex flex-col">
        <Box className="max-w-md mx-auto">
          
          <header className="mb-12">
            <Typography variant="overline" className="text-blue-600 font-black tracking-[0.2em]">
              ISSUE NO. {id} / DATA-STREAM
            </Typography>
            <Typography variant="h2" className="text-5xl md:text-7xl font-black text-slate-900 mt-4 leading-none lowercase italic">
              {post?.title}
            </Typography>
          </header>

          <div className="flex items-center gap-4 mb-12">
            <div className="h-[1px] bg-slate-200 grow" />
            <Chip label={`Author ID: ${post?.userId}`} variant="outlined" className="rounded-none border-slate-900 font-mono" />
          </div>

          <article className="prose prose-blue">
            <Typography variant="h5" className="text-slate-800 font-bold mb-8 leading-relaxed">
              "{post?.body}"
            </Typography>
            
            <Typography className="text-blue-200 leading-loose text-center mb-10">
              Това не е просто текст, а част от твоята дигитална колекция. В този изглед залагаме на 
              чистата типография и празното пространство (whitespace). Когато потребителят скролва тук, 
              изображението вляво остава стабилно, създавайки паралакс ефект.
              
            </Typography>

           

            <Typography className="text-slate-500 leading-loose text-lg">
              Thanks for reading 
            </Typography>
          </article>

          <footer className="mt-20 pt-10 border-t border-slate-200">
            <Button 
              component={Link} 
              to="/" 
              variant="outlined" 
              className="border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white px-10 py-3 rounded-none font-bold"
            >
              FINISH READING
            </Button>
          </footer>
        </Box>
      </Box>

    </Box>
  );
};

export default Details;