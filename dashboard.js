import * as React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import Homepage from './pages/Homepage';
import AddStudentPage from './pages/AddStudent';
import StudentListPage from './pages/StudentList';
import ReviewPage from './pages/ReviewPage';

const Stack = createNativeStackNavigator();

export default function Dashboard(){
    return(
        <NavigationContainer>
            <Stack.Navigator initialRouteName="Home">
                <Stack.Screen name="Home" component={Homepage}/>
                <Stack.Screen name ="AddStudent" component={AddStudentPage}/>
                <Stack.Screen name="StudentList" component={StudentListPage}/>
                <Stack.Screen name="Review" component={ReviewPage}/>    
            </Stack.Navigator>
        </NavigationContainer>
    );
}