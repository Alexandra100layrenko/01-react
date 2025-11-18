//Завдання 8. HTTP-запити

import axios from "axios";

interface Posted {
  id: number;
  title: string;
  body: string;
}

async function fetchPosts(): Promise<Posted[]>{
  const response = await axios.get<Posted[]>(
    'https://jsonplaceholder.typicode.com/posts'
  );
  return response.data;
}

fetchPosts().then((posts) => {
  console.log(posts[0].title);
});
