<template>
  <div class="auth-container">
    <div class="card auth-card">
      <div class="card-body">
        <h3 class="text-center mb-4">Đăng nhập</h3>

        <form @submit.prevent="login">
          <div class="form-group mb-3">
            <label for="email"> E-mail </label>

            <input
              id="email"
              v-model="form.email"
              type="email"
              class="form-control"
              placeholder="Nhập e-mail"
              required
            />
          </div>

          <div class="form-group mb-3">
            <label for="password"> Mật khẩu </label>

            <input
              id="password"
              v-model="form.password"
              type="password"
              class="form-control"
              placeholder="Nhập mật khẩu"
              required
            />
          </div>

          <div v-if="errorMessage" class="alert alert-danger">
            {{ errorMessage }}
          </div>

          <button
            type="submit"
            class="btn btn-primary w-100"
            :disabled="loading"
          >
            <i v-if="loading" class="fa-solid fa-spinner fa-spin"></i>

            {{ loading ? "Đang đăng nhập..." : "Đăng nhập" }}
          </button>
        </form>

        <div class="text-center mt-3">
          Chưa có tài khoản?

          <router-link :to="{ name: 'register' }"> Đăng ký </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import AuthService from "@/services/auth.service";

export default {
  data() {
    return {
      form: {
        email: "",
        password: "",
      },

      loading: false,
      errorMessage: "",
    };
  },

  methods: {
    async login() {
      this.loading = true;
      this.errorMessage = "";

      try {
        await AuthService.login(this.form);

        this.$router.push({
          name: "contactbook",
        });
      } catch (error) {
        console.log(error);

        this.errorMessage =
          error.response?.data?.message ||
          "E-mail hoặc mật khẩu không chính xác.";
      } finally {
        this.loading = false;
      }
    },
  },
};
</script>

<style scoped>
.auth-container {
  min-height: 80vh;
  display: flex;
  justify-content: center;
  align-items: center;
}

.auth-card {
  width: 100%;
  max-width: 420px;
}
</style>
