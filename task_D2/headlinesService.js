class NewsService {
  constructor(cache, source) {
    this.cache = cache;
    this.source = source;
  }

  async fetchHeadlines() {
    const stored = await this.cache.get("headlines");
    if (stored) return stored;

    const result = await this.source.fetch();
    await this.cache.set("headlines", result);
    return result;
  }
}

module.exports = NewsService;
