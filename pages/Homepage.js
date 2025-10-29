import React from "react";
import {View, Text, Button} from 'react-native';
import styles from "../style";

export default function Homepage({navigation}){
    return(
        <View style={styles.container}>
            <Text style={styles.title}>Welcome to my App</Text>
            <View style={{width: '30%', alignItems: 'center'}}>
                <View style={styles.buttonContainer}>
                    <Button 
                        title = "Add Student" 
                        onPress={() => navigation.navigate('AddStudent')}
                        color="#2196F3"
                    />
                </View>
                <View style={styles.buttonContainer}>
                    <Button
                        title="View Student"
                        onPress={() => navigation.navigate('StudentList')}
                        color="#2196F3"
                    />
                </View>
            </View>
        </View>
    );
} 