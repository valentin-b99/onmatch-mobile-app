export const SET_DATA = 'USER/SET_DATA';
export const setData = data => ({ type: SET_DATA, payload: data });

export const UPDATE_DATA = 'USER/UPDATE_DATA';
export const updateData = data => ({ type: UPDATE_DATA, payload: data });

export const SET_TOKEN = 'USER/SET_TOKEN';
export const setToken = token => ({ type: SET_TOKEN, payload: token });

export const RESET_TOKEN = 'USER/RESET_TOKEN';
export const resetToken = () => ({ type: RESET_TOKEN, payload: null });
