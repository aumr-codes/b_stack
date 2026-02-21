const { Builder, By, until } = require('selenium-webdriver');

test('Sauce Login', async () => {

  const caps = {
    browserName: 'chrome',
    'bstack:options': {
      os: 'Windows',
      osVersion: '11',
      userName: process.env.BROWSERSTACK_USERNAME,
      accessKey: process.env.BROWSERSTACK_ACCESS_KEY,
      buildName: 'WanderStack Login',
      sessionName: 'Sauce Login',
      browserstack: {
        aiAuthoring: true
      }
    }
  };

  const driver = await new Builder()
    .usingServer('https://hub.browserstack.com/wd/hub')
    .withCapabilities(caps)
    .build();

  try {
    // Open SauceDemo
    await driver.get('https://www.saucedemo.com/');

    // Enter username
    await driver.findElement(By.id('user-name')).sendKeys('standard_user');

    // Enter password
    await driver.findElement(By.id('password')).sendKeys('secret_sauce');

    // Click login
    await driver.findElement(By.id('login-button')).click();

    // Wait until inventory page loads
    await driver.wait(until.urlContains('inventory'), 10000);

  } finally {
    await driver.quit();
  }
});