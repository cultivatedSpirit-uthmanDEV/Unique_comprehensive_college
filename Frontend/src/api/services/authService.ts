import { apiClient, USE_MOCK_API } from '../client';
import { API_ENDPOINTS } from '../endpoints';
import { AuthUser, LoginPayload, LoginResponse, UserRole } from '../../types/auth.types';

const MOCK_USERS: Record<UserRole, AuthUser> = {
  STUDENT: {
    id: 'stu-410',
    fullName: 'Tariq Babatunde Adeleke',
    email: 't.adeleke@crestwood.sch.ng',
    role: 'STUDENT',
    campus: 'Victoria Island Campus',
    identifier: 'CW-2023-410',
  },
  TEACHER: {
    id: 'stf-104',
    fullName: 'Mr. Chinedu Okonkwo',
    email: 'c.okonkwo@crestwood.sch.ng',
    role: 'TEACHER',
    campus: 'Victoria Island Campus',
    identifier: 'CW-STF-104',
  },
  ADMIN: {
    id: 'adm-001',
    fullName: 'Chief (Mrs.) Abisola Adeyemi',
    email: 'proprietress@crestwood.sch.ng',
    role: 'ADMIN',
    campus: 'Victoria Island Campus',
    identifier: 'CW-ADMIN-01',
  },
};

export const authService = {
  async login(payload: LoginPayload): Promise<LoginResponse> {
    if (USE_MOCK_API) {
      await new Promise((r) => setTimeout(r, 500));
      const role: UserRole = payload.role || 'STUDENT';
      const user = MOCK_USERS[role];
      const response: LoginResponse = {
        accessToken: `mock-jwt-${role.toLowerCase()}-token`,
        refreshToken: `mock-refresh-${role.toLowerCase()}-token`,
        user,
      };
      localStorage.setItem('crestwood_access_token', response.accessToken);
      localStorage.setItem('crestwood_user', JSON.stringify(response.user));
      return response;
    }

    const { data } = await apiClient.post<LoginResponse>(
      API_ENDPOINTS.AUTH.LOGIN,
      payload
    );
    localStorage.setItem('crestwood_access_token', data.accessToken);
    localStorage.setItem('crestwood_user', JSON.stringify(data.user));
    return data;
  },

  async requestPasswordReset(email: string): Promise<{ message: string }> {
    if (USE_MOCK_API) {
      await new Promise((r) => setTimeout(r, 450));
      return {
        message: `Password recovery instructions have been dispatched to ${email} if an institutional account exists.`,
      };
    }
    const { data } = await apiClient.post<{ message: string }>(
      API_ENDPOINTS.AUTH.FORGOT_PASSWORD,
      { email }
    );
    return data;
  },

  getStoredUser(): AuthUser | null {
    const raw = localStorage.getItem('crestwood_user');
    if (!raw) return null;
    try {
      return JSON.parse(raw) as AuthUser;
    } catch {
      return null;
    }
  },

  logout() {
    localStorage.removeItem('crestwood_access_token');
    localStorage.removeItem('crestwood_user');
  },
};
