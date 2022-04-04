/* eslint-disable no-unused-vars */
import axios from 'axios';
import join from 'url-join';

import Config from '../../config';

const axiosDefaultOptions = {
  url: 'http://localhost:1337/',
  prefix: '/api',
  responseType: 'json',
  ...Config.api,
};

const useStrapi = () => {
  const axiosInstance = axios.create({
    baseURL: join(axiosDefaultOptions.url, axiosDefaultOptions.prefix),
    ...axiosDefaultOptions,
  });

  axiosInstance.interceptors.request.use(config => {
    /*const token = this.getToken();
    if (token) {
      config.headers = {
        ...config.headers,
        Authorization: `Bearer ${token}`,
      };
    }*/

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

  const login = async data => {
    //this.removeToken();
    const { user, jwt } = await request('post', '/auth/local', { data });
    //this.setToken(jwt);
    //this.user = user;
    return { user, jwt };
  };

  const register = async data => {
    //this.removeToken();
    const { user, jwt } = await request('post', '/auth/local/register', { data });
    //this.setToken(jwt);
    //this.user = user;
    return { user, jwt };
  };

  const forgotPassword = async data => {
    //this.removeToken();
    return request('post', '/auth/forgot-password', { data });
  };

  const resetPassword = async data => {
    //this.removeToken();
    const { user, jwt } = await request('post', '/auth/reset-password', { data });
    //this.setToken(jwt);
    //this.user = user;
    return { user, jwt };
  };

  const sendEmailConfirmation = async data => {
    return request('post', '/auth/send-email-confirmation', { data });
  };

  const logout = () => {
    //this.user = null;
    //this.removeToken();
  };

  const find = (contentType, params) => {
    return request('get', `/${contentType}`, { params });
  };

  const findOne = (contentType, id, params) => {
    return request('get', `/${contentType}/${id}`, { params });
  };

  const create = (contentType, data, params) => {
    return request('post', `/${contentType}`, { data: { data }, params });
  };

  const update = (contentType, id, data, params) => {
    return request('put', `/${contentType}/${id}`, { data: { data }, params });
  };

  const _delete = (contentType, id, params) => {
    return request('delete', `/${contentType}/${id}`, { params });
  };

  const fetchUser = async () => {
    try {
      const user = await request('get', '/users/me');
      //this.user = user;
    } catch (e) {
      logout();
    }

    return this.user;
  };

  const getToken = () => {
    /*const { useLocalStorage, key } = this.options.store;
    if (isBrowser()) {
      const token = useLocalStorage
        ? window.localStorage.getItem(key)
        : (Cookies.get(key) as string);

      if (typeof token === "undefined") return null;

      return token;
    }*/

    return null;
  };

  const setToken = token => {
    /*const { useLocalStorage, key, cookieOptions } = this.options.store;
    if (isBrowser()) {
      useLocalStorage
        ? window.localStorage.setItem(key, token)
        : Cookies.set(key, token, cookieOptions);
    }*/
  };

  const removeToken = () => {
    /*const { useLocalStorage, key } = this.options.store;
    if (isBrowser()) {
      useLocalStorage
        ? window.localStorage.removeItem(key)
        : Cookies.remove(key);
    }*/
  };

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
    removeToken,
  };
};

export default { useStrapi };
