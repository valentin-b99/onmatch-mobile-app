import axios from 'axios';
import join from 'url-join';
import { useDispatch } from 'react-redux';
import Constants from 'expo-constants';

import { getUserData as useCurrentUserData, getUserToken as useCurrentUserToken } from 'redux/user/selector';
import {
  setData as setUserData,
  updateData as updateUserData,
  setToken as setUserToken,
  resetToken as resetUserToken,
} from 'redux/user/actions';

const axiosDefaultOptions = {
  url: Constants.manifest.extra.apiUrl ?? 'http://localhost:1337/',
  prefix: '/api',
  responseType: 'json',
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

  const getFileUrl = (fileObj, type = 'avatar') => {
    if (fileObj?.url) {
      if (fileObj.url.startsWith('https://') || fileObj.url.startsWith('http://')) {
        return fileObj.url;
      }
      return join(axiosDefaultOptions.url, fileObj.url);
    }
    return `https://onmatch.s3.eu-west-3.amazonaws.com/default-${type}.png`;
  };

  /**
   * Basic axios request
   *
   * @param  {Method} method - HTTP method
   * @param  {string} url - Custom or Strapi API URL
   * @param  {AxiosRequestConfig} axiosConfig? - Custom Axios config
   * @returns Promise
   */
  const request = async (method, url, axiosConfig) => {
    const token = getToken();

    try {
      const response = await axiosInstance.request({
        method,
        url,
        ...axiosConfig,
        headers: {
          ...(axiosConfig?.headers ?? {}),
          ...(token && { Authorization: `Bearer ${token}` }),
        },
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
      } else if (e.response.status === 401) {
        logout();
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
   * @param  {string} type - Type of the new user: "job_seeker" or "recruiter"
   * @returns Promise
   */
  const register = ({ email, password, type }) =>
    request('post', '/auth/local/register', {
      data: {
        email,
        password,
        type,
        confirmed: false,
      },
    });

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
  const sendEmailConfirmation = ({ email }) =>
    request('post', '/auth/send-email-confirmation', { data: { email } });

  /**
   * Confirm user email & retrieve his data and JWT
   *
   * @param  {string} email - The email of the user
   * @param  {string} confirmationToken - The confirmation token of the user
   * @returns Promise
   */
  const confirmEmail = async ({ email, confirmationToken }) => {
    await removeToken();
    const { user, jwt } = await request('post', '/auth/email-confirmation', { data: { email, confirmationToken } });
    await setToken(jwt);
    await setUser(user);
    return { user, jwt };
  };

  /**
   * Logout by removing authentication token
   *
   * @returns void
   */
  const logout = async () => {
    await removeToken();
    await setUser(null);
  };

  /**
   * Get a list of {content-type} entries
   *
   * @param  {string} endpoint - Endpoint
   * @param  {AxiosRequestConfig['params']} params? - Filter and order queries
   * @returns Promise
   */
  const find = (endpoint, params = {}) =>
    request('get', join('/', endpoint), { params });

  /**
   * Get a specific {content-type} entry
   *
   * @param  {string} endpoint - Endpoint
   * @param  {string|number} id - ID of entry
   * @param  {AxiosRequestConfig['params']} params? - Filter and order queries
   * @returns Promise
   */
  const findOne = (endpoint, id = '', params = {}) =>
    request('get', join('/', endpoint, id.toString()), { params });

  /**
   * Create a {content-type} entry
   *
   * @param  {string} endpoint - Endpoint name pluralized
   * @param  {AxiosRequestConfig['data']} data - New entry
   * @param  {AxiosRequestConfig['params']} params? - Filter and order queries
   * @returns Promise
   */
  const create = (endpoint, data, params = {}) =>
    request('post', join('/', endpoint), { data, params });

  /**
   * Update a specific entry
   *
   * @param  {string} endpoint - Endpoint
   * @param  {string|number|object} idOrData - ID of entry to be updated or new data entry
   * @param  {AxiosRequestConfig['data']} dataOrParams - New entry data or Filter and order queries
   * @param  {AxiosRequestConfig['params']} params? - Filter and order queries
   * @returns Promise
   */
  const update = (endpoint, idOrData = '', dataOrParams = {}, params = {}) => {
    if (typeof idOrData === 'object') {
      return request('patch', join('/', endpoint), { data: idOrData, params: dataOrParams });
    }
    return request('patch', join('/', endpoint, idOrData.toString()), { data: dataOrParams, params });
  };

  /**
   * Delete en entry
   *
   * @param  {string} endpoint - Endpoint
   * @param  {string|number} id - ID of entry to be deleted
   * @param  {AxiosRequestConfig['params']} params? - Filter and order queries
   * @returns Promise
   */
  const _delete = (endpoint, id = '', params = {}) =>
    request('delete', join('/', endpoint, id.toString()), { params });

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

  const uploadMedia = async (file, type, name) => {
    const data = new FormData();
    data.append('files', {
      uri: file,
      type: type,
      name: name,
    });

    const headers = new Headers();
    headers.append('Authorization', `Bearer ${currentUserToken}`);

    const requestOptions = {
      method: 'POST',
      headers: headers,
      body: data,
    };

    const response = await fetch(join(axiosDefaultOptions.url, axiosDefaultOptions.prefix, '/upload'), requestOptions);
    return response.json();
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
    confirmEmail,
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
    getFileUrl,
    uploadMedia,
  };
};
