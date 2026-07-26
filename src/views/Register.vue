<template>
  <div class="auth-container">
    <div class="card auth-card">
      <div class="card-body">
        <h3 class="text-center mb-4">Đăng ký tài khoản</h3>

        <form @submit.prevent="register">
          <div class="form-group mb-3">
            <label for="name"> Họ tên </label>

            <input
              id="name"
              v-model="form.name"
              type="text"
              class="form-control"
              placeholder="Nhập họ tên"
              required
            />
          </div>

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

          <div class="form-group mb-3">
            <label for="password_confirmation"> Xác nhận mật khẩu </label>

            <input
              id="password_confirmation"
              v-model="form.password_confirmation"
              type="password"
              class="form-control"
              placeholder="Nhập lại mật khẩu"
              required
            />
          </div>

          <div v-if="errorMessage" class="alert alert-danger">
            {{ errorMessage }}
          </div>

          <div v-if="successMessage" class="alert alert-success">
            {{ successMessage }}
          </div>

          <button
            type="submit"
            class="btn btn-success w-100"
            :disabled="loading"
          >
            <i v-if="loading" class="fa-solid fa-spinner fa-spin"></i>

            {{ loading ? "Đang đăng ký..." : "Đăng ký" }}
          </button>
        </form>

        <div class="text-center mt-3">
          Đã có tài khoản?

          <router-link :to="{ name: 'login' }"> Đăng nhập </router-link>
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
        name: "",
        email: "",
        password: "",
        password_confirmation: "",
      },

      loading: false,
      errorMessage: "",
      successMessage: "",
    };
  },

  methods: {
    async register() {
      this.errorMessage = "";
      this.successMessage = "";

      if (this.form.password !== this.form.password_confirmation) {
        this.errorMessage = "Mật khẩu xác nhận không khớp.";

        return;
      }

      this.loading = true;

      try {
        await AuthService.register(this.form);

        this.successMessage = "Đăng ký tài khoản thành công.";

        setTimeout(() => {
          this.$router.push({
            name: "login",
          });
        }, 1000);
      } catch (error) {
        console.log(error);

        this.errorMessage =
          error.response?.data?.message || "Đăng ký thất bại.";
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
