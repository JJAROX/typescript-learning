const prodConfig = {
  apiUrl: "https://api.example.com",
  timeoutMs: 5000,
  debugMode: false,
};

const devConfig = {
  ...prodConfig,
};
devConfig.debugMode = true;

const appName = "ShopApp";
const formattedName = appName;

let retryCount: number;
retryCount = 3;

console.log("PROD debug:", prodConfig.debugMode);
console.log("DEV debug:", devConfig.debugMode);
console.log(formattedName, retryCount);
