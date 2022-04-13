import { useSelector } from 'react-redux';

export const getUser = () => useSelector(state => state.user);

export const getUserData = () => useSelector(state => state.user.data);

export const getUserToken = () => useSelector(state => state.user.token);
