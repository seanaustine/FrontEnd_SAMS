import {View, Text, Button, ActivityIndicator, FlatList} from 'react-native';
import axios from 'axios';
import { useState } from 'react';
import { useEffect } from 'react/cjs/react.development';
import styles from '../style';

export default function StudentListPage(){
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get("http://127.0.0.1:8000/studentapi/api/users/")
        .then((res) => {
            setUsers(res.data);
            setLoading(false);
        })
        .catch((error) => {
            console.error(err);
            setLoading(false);
        })
    }, []);

    if (loading) {
        return (
            <View style={styles.container}>
                <ActivityIndicator size="large" color="#2c3e50" />
                <Text style={styles.loadingText}>Loading Users...</Text>
            </View>
        );
    }

    return(
        <View style={styles.container}>
            <Text style={styles.title}>Student List Page</Text>
            <FlatList
                data={users}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({item}) => (
                    <View style={styles.userContainer}>
                        <Text style={styles.userText}>{item.full_name}</Text>
                        <Text style={styles.userEmail}>Student ID: {item.student_id}</Text>
                        <Text style={styles.userEmail}>Course: {item.course}</Text>
                        <Text style={styles.userEmail}>Year Level: {item.year_level}</Text>


                        <Button
                        title="Edit"
                        color="#10b981"/>

                        <Button
                        title="Delete"
                        color="#ef4444"/>
                    </View>
                )}
            />
        </View>
    );
}