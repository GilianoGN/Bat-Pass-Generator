import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import styles from './style';
import { BatLogo } from '../../components/batlogo/BatLogo';
import { BatButton } from '../../components/batbutton/BatButton';
import { BatBarButton } from '../../components/batbarbutton/BatBarButton';


export default function Home(){
  const [isActive, setisActive] = useState(false);
  const [passwordLength, setpasswordLength] = useState(8);

  function handleSymbol(){
    setisActive((oldValue:boolean) => !oldValue);
  }

  function handleSetPasswordLength(lenght: number) {
    setpasswordLength(lenght);
  }

    return(
        <View style={isActive ? styles.container1 : styles.container2}>
            <BatBarButton onSelectLength={handleSetPasswordLength}/>
            <TouchableOpacity onPress={handleSymbol}>
                <View style={styles.logoContainer}>
                    <BatLogo/>
                </View>
            </TouchableOpacity>
            <View style={styles.inputContainer}>
                <BatButton passwordLength={passwordLength}/>
            </View>
            <StatusBar style="light" />
        </View>
    )
}