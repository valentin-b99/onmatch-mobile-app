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

const url = 'http://localhost:1337/';

const axiosDefaultOptions = {
  url: url,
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
    if (!currentUserToken) {
      setUser(null);
    } else {
      fetchUser();
    }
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

  const getBaseUrl = () => url.slice(0, url.length - 1);

  /**
   * Basic axios request
   *
   * @param  {Method} method - HTTP method
   * @param  {string} url - Custom or Strapi API URL
   * @param  {AxiosRequestConfig} axiosConfig? - Custom Axios config
   * @returns Promise
   */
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

  /**
   * Authenticate user & retrieve his JWT
   *
   * @param  {string} identifier - The email or username of the user
   * @param  {string} password - The password of the user
   * @returns Promise
   */
  const login = async ({ identifier, password }) => {
    await removeToken();
    const { user, jwt } = await request('post', '/auth/local', { data: { identifier, password } });
    await setToken(jwt);
    await setUser(user);
    return { user, jwt };
  };

  /**
   * Register a new user & retrieve JWT
   *
   * @param  {string} email - Email of the new user
   * @param  {string} password - Password of the new user
   * @returns Promise
   */
  const register = async ({ email, password }) => {
    await removeToken();
    const { user, jwt } = await request('post', '/auth/local/register', { data: { email, password } });
    await setToken(jwt);
    await setUser(user);
    return { user, jwt };
  };

  /**
   * Send an email to a user in order to reset his password
   *
   * @param  {string} email - Email of the user who forgot his password
   * @returns Promise
   */
  const forgotPassword = async ({ email }) => {
    await removeToken();
    return request('post', '/auth/forgot-password', { data: { email } });
  };

  /**
   * Reset the user password
   *
   * @param  {string} code - Code received by email after calling the `forgotPassword` method
   * @param  {string} password - New password of the user
   * @param  {string} passwordConfirmation - Confirmation of the new password of the user
   * @returns Promise
   */
  const resetPassword = async ({ code, password, passwordConfirmation }) => {
    await removeToken();
    const { user, jwt } = await request(
      'post',
      '/auth/reset-password',
      { data: { code, password, passwordConfirmation } }
    );
    await setToken(jwt);
    await setUser(user);
    return { user, jwt };
  };

  /**
   * Send programmatically an email to a user in order to confirm his account
   *
   * @param  {string} email - Email of the user who want to be confirmed
   * @returns Promise
   */
  const sendEmailConfirmation = ({ email }) => request('post', '/auth/send-email-confirmation', { data: { email } });

  /**
   * Logout by removing authentication token
   *
   * @returns void
   */
  const logout = async () => {
    await setUser(null);
    await removeToken();
  };

  /**
   * Get a list of {content-type} entries
   *
   * @param  {string} contentType - Content type's name pluralized
   * @param  {AxiosRequestConfig["params"]} params? - Filter and order queries
   * @returns Promise
   */
  const find = (contentType, params) => request('get', `/${contentType}`, { params });

  /**
   * Get a specific {content-type} entry
   *
   * @param  {string} contentType - Content type's name pluralized
   * @param  {string|number} id - ID of entry
   * @returns Promise
   */
  const findOne = (contentType, id, params) => request('get', `/${contentType}/${id}`, { params });

  /**
   * Create a {content-type} entry
   *
   * @param  {string} contentType - Content type's name pluralized
   * @param  {AxiosRequestConfig["data"]} data - New entry
   * @returns Promise
   */
  const create = (contentType, data, params) => request('post', `/${contentType}`, { data: { data }, params });

  /**
   * Update a specific entry
   *
   * @param  {string} contentType - Content type's name pluralized
   * @param  {string|number} id - ID of entry to be updated
   * @param  {AxiosRequestConfig["data"]} data - New entry data
   * @returns Promise
   */
  const update = (contentType, id, data, params) => request('put', `/${contentType}/${id}`, { data: { data }, params });

  /**
   * Delete en entry
   *
   * @param  {string} contentType - Content type's name pluralized
   * @param  {string|number} id - ID of entry to be deleted
   * @returns Promise
   */
  const _delete = (contentType, id, params) => request('delete', `/${contentType}/${id}`, { params });

  /**
   * Refresh local data of the logged-in user
   *
   * @returns Promise<StrapiUser>
   */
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

  /**
   * Get token in Axios headers & in choosen storage
   *
   * @returns string
   */
  const getToken = () => currentUserToken;

  /**
   * Set token in Axios headers & in choosen storage
   *
   * @param  {string} token - Token retrieve from login or register method
   * @returns void
   */
  const setToken = async token => dispatch(setUserToken(token));

  /**
   * Get current connected user
   *
   * @returns StrapiUser
   */
  const getUser = () => currentUserData;

  /**
   * Define local data of the logged-in user
   *
   * @param  {StrapiUser} user - New user data
   * @returns void
   */
  const setUser = async user => dispatch(setUserData(user));

  /**
   * Update data of the current logged-in user
   *
   * @param  {StrapiUser} user - User data to change
   * @returns void
   */
  const updateUser = async user => dispatch(updateUserData(user));

  /**
   * Remove token in Axios headers & in choosen storage (Cookies or Local)
   *
   * @returns void
   */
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
    getBaseUrl,
  };
};
