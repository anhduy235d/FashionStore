import axiosClient from './axiosClient';

const authApi = {
  login(data) {
    // { email, password }
    return axiosClient.post('/auth/login', data);
  },

  register(data) {
    // { email, password, fullName, phone, duong, huyen, tinh, xa }
    return axiosClient.post('/auth/register', data);
  },

  forgotPassword(data) {
    // { email }
    return axiosClient.post('/auth/forgot-password', data, {
      responseType: 'text',
    });
  },

  verifyOtp(data) {
    // { email, otp }
    return axiosClient.post('/auth/verify-otp', data, {
      responseType: 'text',
    });
  },

  resetPassword(data) {
    // { email, otp, newPassword }
    return axiosClient.post('/auth/reset-password', data, {
      responseType: 'text',
    });
  },
};

export default authApi;
