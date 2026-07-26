<script>
import AuthService from "@/services/auth.service";

export default {
  data() {
    return {
      user: null,
    };
  },

  mounted() {
    this.loadUser();
  },

  methods: {
    loadUser() {
      this.user = AuthService.getCurrentUser();
    },

    logout() {
      AuthService.logout();

      this.$router.push({
        name: "login",
      });
    },
  },
};
</script>

<template>
  <nav class="navbar navbar-expand navbar-dark bg-dark">
    <!-- Tên ứng dụng -->
    <router-link to="/" class="navbar-brand">
      Ứng dụng Quản lý danh bạ
    </router-link>

    <!-- Menu bên trái -->
    <div class="mr-auto navbar-nav">
      <li class="nav-item">
        <router-link :to="{ name: 'contactbook' }" class="nav-link">
          Danh bạ
          <i class="fas fa-address-book"></i>
        </router-link>
      </li>
    </div>

    <!-- User menu -->
    <div v-if="user" class="dropdown">
      <button
        class="btn btn-dark dropdown-toggle"
        type="button"
        data-toggle="dropdown"
      >
        <i class="fas fa-user-circle"></i>

        {{ user.name }}
      </button>

      <div class="dropdown-menu dropdown-menu-right">
        <div class="dropdown-item-text">
          <strong>{{ user.name }}</strong>
        </div>

        <div class="dropdown-item-text">
          <small>
            {{ user.email }}
          </small>
        </div>

        <div class="dropdown-divider"></div>

        <button class="dropdown-item" @click="logout">
          <i class="fas fa-sign-out-alt"></i>
          Đăng xuất
        </button>
      </div>
    </div>
  </nav>
</template>
