import type {
  AuthResponse,
  LoginCredentials,
  RegisterData,
  ChangePasswordData,
  User,
  BaseApiResponse,
} from "@/types";

const STATIC_GUEST_USER: User = {
  id: 0,
  email: "guest@sen-web.local",
  name: "Khách (Guest)",
  role: "customer" as any,
  isActive: true,
  points: 100,
  senPetals: 10,
  coins: 50,
} as any;

const STATIC_TOKEN = "static-guest-token-xyz";

class AuthService {
  async login(_credentials: LoginCredentials): Promise<AuthResponse> {
    return {
      success: true,
      message: "Đăng nhập thành công (Static)",
      data: {
        user: STATIC_GUEST_USER,
        token: STATIC_TOKEN,
      },
    };
  }

  async register(_userData: RegisterData): Promise<AuthResponse> {
    return {
      success: true,
      message: "Đăng ký thành công (Static)",
      data: {
        user: STATIC_GUEST_USER,
        token: STATIC_TOKEN,
      },
    };
  }

  async logout(): Promise<BaseApiResponse<void>> {
    return {
      success: true,
      message: "Đăng xuất thành công",
    };
  }

  async getMe(): Promise<BaseApiResponse<User>> {
    return {
      success: true,
      data: STATIC_GUEST_USER,
      message: "Thành công",
    };
  }

  async changePassword(_data: ChangePasswordData): Promise<BaseApiResponse<void>> {
    return { success: true, message: "Đổi mật khẩu thành công" };
  }

  async forgotPassword(_email: string): Promise<BaseApiResponse<void>> {
    return { success: true, message: "Đã gửi email" };
  }

  async resetPassword(_token: string, _newPassword: string): Promise<BaseApiResponse<void>> {
    return { success: true, message: "Đặt lại mật khẩu thành công" };
  }

  async verifyEmail(_token: string): Promise<BaseApiResponse<void>> {
    return { success: true, message: "Xác thực email thành công" };
  }

  async resendVerification(_email: string): Promise<BaseApiResponse<void>> {
    return { success: true, message: "Đã gửi lại email xác thực" };
  }

  async refreshToken(): Promise<AuthResponse> {
    return {
      success: true,
      message: "Refresh token thành công",
      data: {
        user: STATIC_GUEST_USER,
        token: STATIC_TOKEN,
      },
    };
  }

  async checkEmailExists(_email: string): Promise<boolean> {
    return false;
  }

  async validateToken(_token: string): Promise<boolean> {
    return true;
  }

  async googleLogin(_token: string | { idToken?: string; accessToken?: string }): Promise<AuthResponse> {
    return {
      success: true,
      message: "Đăng nhập Google thành công (Static)",
      data: {
        user: STATIC_GUEST_USER,
        token: STATIC_TOKEN,
      },
    };
  }
}

export default new AuthService();

