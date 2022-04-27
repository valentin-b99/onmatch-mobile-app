import { useSelector } from 'react-redux';

export const getNavbarDisplay = () => useSelector(state => state.navbar.display);

export const getNavbarKeyboard = () => useSelector(state => state.navbar.keyboard);

export const getNavbarLoading = () => useSelector(state => state.navbar.loading);

export const getNavbarMainDisplay = () =>
  useSelector(({ navbar }) => navbar.display && !navbar.keyboard && !navbar.loading);
