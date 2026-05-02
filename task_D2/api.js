const axios = require('axios');

async function loadPost(postId) {
  const { data } = await axios.get(`https://jsonplaceholder.typicode.com/posts/${postId}`);
  if (!data) throw new Error('Post not found');
  return { id: data.id, title: data.title };
}

module.exports = { loadPost };
