import { View, Text, Button, TextInput } from "react-native";
import styles from "../style";
import React, {useState} from "react";

export default function AddStudentPage({navigation}){
    const[formData, setFormData] = useState({
        full_name: '',
        student_id: '',
        course: '',
        year_level: '',
    });

    const handleChange = (field, value) => {
        setFormData({...formData, [field]: value});
    };

    return(
        <View style={styles.container}>
            <View style={styles.userContainer}>
                <Text style={styles.title}>Add Student Page</Text>

                <TextInput style={styles.input}
                placeholder="Fullname"
                value={formData.full_name}
                onChangeText={(text) => handleChange('full_name', text)}
                />
                <TextInput style={styles.input}
                placeholder="Student ID"
                keyboardType="numeric"
                value={formData.student_id}
                onChangeText={(text) => handleChange('student_id', text)}
                />
                <TextInput style={styles.input}
                placeholder="Course"
                value={formData.course}
                onChangeText={(text) => handleChange('course', text)}
                />
                <TextInput style={styles.input}
                placeholder="Year Level"
                keyboardType="numeric"
                value={formData.year_level}
                onChangeText={(text) => handleChange('year_level', text)}
                />
                <View style={styles.buttonContainer}>
                    <Button style={styles.button}
                    title="Review and Submit" 
                    onPress={() => navigation.navigate('Review', { formData })}/>
                </View>
            </View>
        </View>
    );
}