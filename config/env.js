export const ENV = process.env.ENV || "qa";

const config = {
  qa: {
    baseURL: "https://opensource-demo.orangehrmlive.com/web/index.php/",
    apiURL: "https://opensource-demo.orangehrmlive.com/web/index.php/api",
  },
  staging: {
    baseURL: "https://opensource-demo.orangehrmlive.com/web/index.php/",
    apiURL: "https://opensource-demo.orangehrmlive.com/web/index.php/api",
  },
  prod: {
    baseURL: "https://opensource-demo.orangehrmlive.com/web/index.php/",
    apiURL: "https://opensource-demo.orangehrmlive.com/web/index.php/api",
  },
};

export const envConfig = config[ENV]||config.qa;