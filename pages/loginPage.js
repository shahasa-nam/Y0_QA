export class LoginPage {
  constructor(page) {
    this.page = page;
  }

  get signInButton() {
    return this.page.getByText('Sign in');
  }

  get emailInput() {
    return this.page.getByRole('textbox', { name: 'Enter your Email ID' });
  }

  get passwordInput() {
    return this.page.getByRole('textbox', { name: 'Enter Password' });
  }

  get loginButton() {
    return this.page.getByRole('button', { name: 'Login' })
  }

  async login(email, password) {
    if (!email || !password) {
      throw new Error('Invalid login credentials');
    }

    await this.signInButton.click();
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

   async loginWithEnv() {
    const email = process.env.USER_EMAIL;
    const password = process.env.USER_PASSWORD;

    if (!email || !password) {
      throw new Error('Environment credentials not set');
    }

    await this.login(email, password);
  }
}
