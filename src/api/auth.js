//login
export const loginBasicAuth = (username, password) => {
  const authHeader = "Basic " + btoa(username + ":" + password);
  localStorage.setItem("auth", authHeader);
};

//logout
export const logout = () => {
  localStorage.removeItem("auth");
};

//if user authenticated or not
export const isAuthenticated = () => {
  return !!localStorage.getItem("auth");
};
