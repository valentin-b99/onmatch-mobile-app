export const SHOW = 'NAVBAR/SHOW';
export const show = () => ({ type: SHOW, payload: true });

export const HIDE = 'NAVBAR/HIDE';
export const hide = () => ({ type: HIDE, payload: false });

export const KEYBOARD_IS_SHOW = 'NAVBAR/KEYBOARD_IS_SHOW';
export const keyboardIsShow = () => ({ type: KEYBOARD_IS_SHOW, payload: true });

export const KEYBOARD_IS_HIDE = 'NAVBAR/KEYBOARD_IS_HIDE';
export const keyboardIsHide = () => ({ type: KEYBOARD_IS_HIDE, payload: false });

export const LOADING_SHOW = 'NAVBAR/LOADING_SHOW';
export const loadingIsShow = () => ({ type: LOADING_SHOW, payload: true });

export const LOADING_HIDE = 'NAVBAR/LOADING_HIDE';
export const loadingIsHide = () => ({ type: LOADING_HIDE, payload: false });
