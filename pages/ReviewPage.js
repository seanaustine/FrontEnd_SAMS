import { View, Text, Button } from "react-native";
import styles from "../style";
import axios from "axios";


export default function ReviewPage({ route, navigation }) {
    const { formData } = route.params;

    const handleSubmit = async ()=> {
        try {
            const response = await axios.post(
                "http://127.0.0.1:8000/studentapi/api/register/", formData
            );
            console.log(response.data);
        }catch (error){
            console.error(error.response?.data || error.message);
        }
    }

    return (
        <View style={styles.container}>
            <View style={styles.userContainer}>
                <Text style={styles.title}>Review Your Information</Text>
                <Text style={styles.text}>Full Name: {formData.full_name}</Text>
                <Text style={styles.text}>Student ID: {formData.student_id}</Text>
                <Text style={styles.text}>Course: {formData.course}</Text>
                <Text style={styles.text}>Year: {formData.year_level}</Text>
                <View style={styles.buttonRow}>
                    <View style={styles.editButton}>
                        <Button title="Edit" onPress={() => navigation.navigate('AddStudent', { formData })} color="#10b981" />
                    </View>
                    <View style={styles.deleteButton}>
                        <Button title="Submit" onPress={handleSubmit} color="#ef4444" />
                    </View>
                </View>
            </View>
        </View>
    );
}