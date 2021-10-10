import React from 'react';
import { Text, TouchableOpacity, Dimensions, View } from 'react-native';

import { Entypo } from '@expo/vector-icons';
import WaveBar from './Icons/WaveBar';

export default function WaveTopBar({ title = '', text = '', onPress = () => null }) {
    const windowWidth = Dimensions.get('window').width;
    const windowHeight = Dimensions.get('window').height;

    const ovalShape = {
        position: 'absolute',
        top: 0,
        left: 0,
    };

    const textPos = {
        position: 'absolute',
        justifyContent: 'center',
        height: '30%',
        top: windowHeight * 0.12,
        left: windowWidth * 0.08,
    };

    const returnButton = {
        position: 'absolute',
        top: windowHeight * 0.05,
        left: windowWidth * 0.01,
    };

    return (
        <View style={ovalShape}>
            <WaveBar height={350} width={windowWidth} />
            <TouchableOpacity
                onPress={onPress}
                style={returnButton}
                activeOpacity={0.7}
            >
                <Entypo name="chevron-left" size={32} color="#fff" />
            </TouchableOpacity>
            <View style={textPos}>
                <Text
                    style={{
                        fontSize: 50,
                        fontWeight: 'bold',
                        color: '#fff',
                    }}
                >
                    OnMatch.
                </Text>
                <Text
                    style={{
                        fontSize: 36,
                        fontWeight: 'bold',
                        color: '#ffffffAF',
                    }}
                >
                    {title}
                </Text>
                <Text
                    style={{
                        fontSize: 18,
                        fontWeight: 'bold',
                        marginTop: 15,
                        color: '#ffffffAF',
                    }}
                >
                    {text}
                </Text>
            </View>
        </View>
    );
}