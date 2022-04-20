import { useEffect } from 'react';
import axios from 'axios';
import join from 'url-join';
import { useDispatch } from 'react-redux';

import { getUserData as useCurrentUserData, getUserToken as useCurrentUserToken } from 'redux/user/selector';
import {
  setData as setUserData,
  updateData as updateUserData,
  setToken as setUserToken,
  resetToken as resetUserToken,
} from 'redux/user/actions';

import Config from '../../config';

const axiosDefaultOptions = {
  url: 'http://localhost:1337/',
  prefix: '',
  responseType: 'json',
  ...Config.api,
};

const axiosInstance = axios.create({
  baseURL: join(axiosDefaultOptions.url,
    axiosDefaultOptions.prefix),
  ...axiosDefaultOptions,
});

export const useStrapi = () => {
  const dispatch = useDispatch();

  const currentUserData = useCurrentUserData();
  const currentUserToken = useCurrentUserToken();

  useEffect(() => {
    if (!currentUserToken) return;

    fetchUser();
  }, [currentUserToken]);

  axiosInstance.interceptors.request.use(config => {
    const token = getToken();
    if (token) {
      config.headers = {
        ...config.headers,
        Authorization: `Bearer ${token}`,
      };
    }

    return config;
  });

  const request = async (method, url, axiosConfig) => {
    try {
      const response = await axiosInstance.request({
        method,
        url,
        ...axiosConfig,
      });
      return response.data;
    } catch (e) {
      if (!e.response) {
        throw {
          data: null,
          error: {
            status: 500,
            name: 'UnknownError',
            message: e.message,
            details: e,
          },
        };
      } else {
        throw e.response.data;
      }
    }
  };

  const login = async ({ identifier, password }) => {
    await removeToken();
    const { user, jwt } = await request('post', '/auth/local', { data: { identifier, password } });
    await setToken(jwt);
    await setUser(user);
    return { user, jwt };
  };

  const register = async data => { // TODO
    await removeToken();
    const { user, jwt } = await request('post', '/auth/local/register', { data });
    await setToken(jwt);
    await setUser(user);
    return { user, jwt };
  };

  const forgotPassword = async data => { // TODO
    await removeToken();
    return request('post', '/auth/forgot-password', { data });
  };

  const resetPassword = async data => { // TODO
    await removeToken();
    const { user, jwt } = await request('post', '/auth/reset-password', { data });
    await setToken(jwt);
    await setUser(user);
    return { user, jwt };
  };

  const sendEmailConfirmation = data => request('post', '/auth/send-email-confirmation', { data }); // TODO

  const logout = async () => {
    await setUser(null);
    await removeToken();
  };

  const find = (contentType, params) => request('get', `/${contentType}`, { params });

  const findOne = (contentType, id, params) => request('get', `/${contentType}/${id}`, { params });

  const create = (contentType, data, params) => request('post', `/${contentType}`, { data: { data }, params });

  const update = (contentType, id, data, params) => request('put', `/${contentType}/${id}`, { data: { data }, params });

  const _delete = (contentType, id, params) => request('delete', `/${contentType}/${id}`, { params });

  const fetchUser = async () => {
    try {
      const user = await request('get', '/users/me');
      await setUser(user);
      return user;
    } catch (e) {
      await logout();
    }

    return null;
  };

  const getToken = () => currentUserToken;

  const setToken = async token => dispatch(setUserToken(token));

  const getUser = () => currentUserData;

  const setUser = async user => dispatch(setUserData(user));

  const updateUser = async user => dispatch(updateUserData(user));

  const removeToken = async () => dispatch(resetUserToken());

  return {
    request,
    login,
    register,
    forgotPassword,
    resetPassword,
    sendEmailConfirmation,
    logout,
    find,
    findOne,
    create,
    update,
    delete: _delete,
    fetchUser,
    getToken,
    setToken,
    getUser,
    setUser,
    updateUser,
    removeToken,
  };
};
