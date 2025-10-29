import { StyleSheet } from "react-native";

export default StyleSheet.create({
    container:{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f5f7fa',
        padding: 20,
    },

    title:{
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 30,
        color: '#2c3e50',
        textAlign: 'center',
    },

    homepageButtonGroup: {
        width: '80%',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 50,
        paddingVertical: 8,
    },
    buttonContainer:{
        marginVertical: 10,
        width: '100%',
        borderRadius: 10,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 3,
    },

    input: {
        borderColor: '#d1d5db',
        borderRadius: 10,
        width: '80%',
        marginBottom: 15,
        borderWidth: 1,
        padding: 15,
        fontSize: 16,
        backgroundColor: '#ffffff',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 1,
        },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },

    text: {
        fontSize: 16,
        color: '#374151',
        marginBottom: 16,
        fontWeight: '500',
    },

    userContainer: {
        backgroundColor: '#ffffff',
        padding: 15,
        marginVertical: 8,
        marginHorizontal: 10,
        borderRadius: 10,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 3,
        borderWidth: 1,
        borderColor: '#e5e7eb',
    },

    userText: {
        fontSize: 16,
        color: '#374151',
        marginBottom: 8,
        fontWeight: '500',
    },

    userEmail: {
        fontSize: 14,
        color: '#6b7280',
        marginBottom: 5,
    },

    buttonRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 10,
    },

    editButton: {
        backgroundColor: '#10b981',
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 6,
        flex: 1,
        marginRight: 5,
    },

    deleteButton: {
        backgroundColor: '#ef4444',
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 6,
        flex: 1,
        marginLeft: 5,
    },

    buttonText: {
        color: '#ffffff',
        fontSize: 14,
        fontWeight: '600',
        textAlign: 'center',
    },

    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f5f7fa',
    },

    loadingText: {
        marginTop: 10,
        fontSize: 16,
        color: '#6b7280',
    },

})