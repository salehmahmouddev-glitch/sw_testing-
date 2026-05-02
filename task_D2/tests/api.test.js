jest.mock('axios');
const axios = require('axios');
const { loadPost } = require('../api');

describe('loadPost', () => {
  test('returns post when found', async () => {
    axios.get.mockResolvedValue({ data: { id: 1, title: 'Saleh Post', body: 'Saleh Body' } });
    const post = await loadPost(1);
    expect(post).toEqual({ id: 1, title: 'Saleh Post' });
  });

  test('throws when post not found', async () => {
    axios.get.mockRejectedValue(new Error('Post not found'));
    await expect(loadPost(999)).rejects.toThrow('Post not found');
  });

  test('throw error if axios returns null', async () => {
    axios.get.mockResolvedValue({ data: null });
    await expect(loadPost(1)).rejects.toThrow('Post not found');
  });
});
