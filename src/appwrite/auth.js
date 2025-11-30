import conf from '../conf/conf';
import { Client, Account, ID } from 'appwrite';

export class AuthService {
  client = new Client();
  account;

  constructor() {
    this.client
      .setEndpoint(conf.appwriteUrl)       // Must be like: https://cloud.appwrite.io/v1
      .setProject(conf.appwriteProjectId); // Your Project ID

    this.account = new Account(this.client);
  }

  // Create account + auto-login
  async createAccount({ email, password, name }) {
    try {
      // Correct Appwrite syntax:
      await this.account.create(
        ID.unique(),
        email,
        password,
        name
      );

      // Auto-login after account creation
      return await this.login({ email, password });
    } catch (error) {
      console.log("Create Account Error:", error);
      throw error;
    }
  }

  // Login (create session)
  async login({ email, password }) {
    try {
      // Correct Appwrite syntax:
      await this.account.createEmailPasswordSession(email, password);

      // return logged-in user
      return await this.getCurrentUser();

    } catch (error) {
      console.log("Login Error:", error);
      throw error;
    }
  }

  // Fetch currently authenticated user
async getCurrentUser() {
  try {
    const user = await this.account.get();
    return user;
  } catch (error) {
    // Only log if it's not a "no session" error
    if (error.code !== 401) {
      console.log('Appwrite Error:', error);
    }
    return null;
  }
}

  // Logout (delete current session)
  async logout() {
    try {
      await this.account.deleteSession('current');
    } catch (error) {
      console.log("Logout Error:", error);
      throw error;
    }
  }
}

const authService = new AuthService();
export default authService;
