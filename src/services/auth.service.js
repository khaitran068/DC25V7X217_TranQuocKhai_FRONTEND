import api from "./api.service";

const authApi = api("http://localhost:3000/api/users");

const currentUser = JSON.parse(
  localStorage.getItem("user")
);

class AuthService {
  getCurrentUser() {
    return currentUser;
  }

  async login(data) {
    const response = await authApi.post(
      "/login",
      data
    );

    const result = response.data;

    localStorage.setItem(
      "accessToken",
      result.accessToken
    );

    localStorage.setItem(
      "user",
      JSON.stringify(result.user)
    );

    return result;
  }

  async register(data) {
    const response = await authApi.post(
      "/register",
      data
    );

    return response.data;
  }

  logout() {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("user");

    window.location.reload();
  }
}

export default new AuthService();