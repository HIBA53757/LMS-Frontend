
export const selectUser = (state) => state.auth.user;

export const selectToken = (state) => state.auth.token;

export const selectLoading = (state) => state.auth.loading;

export const selectIsAuthenticated = (state) =>
  Boolean(state.auth.token && state.auth.user);
