import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

export const usePosts = () => {
  return useQuery({
    queryKey: ['posts'],
    queryFn: async () => {
      const { data } = await axios.get('https://jsonplaceholder.typicode.com/posts?_limit=10');
      return data;
    },
  });
};