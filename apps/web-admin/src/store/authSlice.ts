import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type Role = 'SUPER_ADMIN' | 'ADMIN' | 'TEACHER' | 'REGISTRAR' | 'FINANCE' | 'NURSE';

interface User {
  name: string;
  role: Role;
  tenantId: string;
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: (state, action: PayloadAction<User>) => {
      state.user = action.payload;
      state.isAuthenticated = true;
    },
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
    },
    setTenant: (state, action: PayloadAction<string>) => {
      if (state.user) {
        state.user.tenantId = action.payload;
      }
    }
  },
});

export const { login, logout, setTenant } = authSlice.actions;
export default authSlice.reducer;
