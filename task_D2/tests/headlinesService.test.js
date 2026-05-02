const NewsService = require('../headlinesService.js');

describe('NewsService', () => {

  test('use cache only', async () => {
    const cache = {
      get: jest.fn().mockResolvedValue(['saleh news']),
      set: jest.fn()
    };

    const source = {
      fetch: jest.fn()
    };

    const service = new NewsService(cache, source);
    const result = await service.fetchHeadlines();

    expect(result).toEqual(['saleh news']);
    expect(source.fetch).not.toHaveBeenCalled();
  });

  test('fetch from source when cache is empty', async () => {
    const cache = {
      get: jest.fn().mockResolvedValue(null),
      set: jest.fn()
    };

    const source = {
      fetch: jest.fn().mockResolvedValue(['saleh news'])
    };

    const service = new NewsService(cache, source);
    const result = await service.fetchHeadlines();

    expect(source.fetch).toHaveBeenCalled();
    expect(cache.set).toHaveBeenCalledWith('headlines', ['saleh news']);
    expect(result).toEqual(['saleh news']);
  });

});
