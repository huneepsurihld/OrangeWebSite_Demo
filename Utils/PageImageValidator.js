export class PageImageValidator {
  constructor(page, logger, request) {
    this.page = page;
    this.logger = logger;
    this.request = request;
  }

  async imageValidator(url) {
  await this.page.goto(url);
  await this.page.waitForSelector("img");

  const allImages = await this.page
    .locator("img")
    .evaluateAll(images =>
      images
        .map(img => img.src)
        .filter(src => src && !src.startsWith("data"))
    );

  const responses = await Promise.all(
    allImages.map(async (image) => {
      const response = await this.request.get(image);

      if (response.status() !== 200) {
        this.logger.error(`BrokenImage: ${image} || status: ${response.status()}`);
      } else {
        this.logger.info(`Working Image: ${image}`);
      }

      return response.status();
    })
  );

   const brokenImages = responses.filter(status => status !== 200);
  expect(brokenImages.length).toBe(0);
}
}