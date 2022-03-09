import React from 'react';
import { Animated, StyleSheet } from 'react-native';
import WINDOW from '../../../constants/window';
import COLORS from '../../../constants/colors';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
    alignItems: 'center',
  },
  middleContainer: {
    flexDirection: 'row',
    marginVertical: 10,
  },
  dot: {
    height: 20,
    width: 20,
    backgroundColor: COLORS.WHITE,
    borderRadius: 50,
  },
});

const CentralLogo = ({ style = null }) => {

  return (
    <Animated.View style={[styles.container, style]}>
      <Animated.View style={styles.dot}/>
      <Animated.View style={styles.middleContainer}>
        <Animated.View style={[styles.dot, { marginRight: 40 }]}/>
        <Animated.View style={styles.dot}/>
      </Animated.View>
      <Animated.View style={styles.dot}/>
    </Animated.View>
  );
};

export default CentralLogo;