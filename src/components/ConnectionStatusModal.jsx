// src/components/ConnectionStatusModal.jsx

import React from 'react';
import { Modal, View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const ConnectionStatusModal = ({ isVisible, message, type, onClose }) => {
    const getBackgroundColor = (modalType) => {
        switch (modalType) {
            case 'success':
                return '#0079FF'; // Yeşil
            case 'error':
                return '#D21312'; // Kırmızı
            case 'disconnected':
                return '#ffc10792'; // Sarı
            default:
                return '#0079FF';
        }
    };

    const getTextColor = (modalType) => {
        return modalType === 'disconnected' ? '#000' : '#FFF';
    };

    return (
        <Modal
            animationType="fade"
            transparent={true}
            visible={isVisible}
            onRequestClose={onClose}
        >
            <View style={styles.centeredView}>
                <View style={[styles.modalView, { backgroundColor: getBackgroundColor(type) }]}>
                    <Text style={[styles.modalText, { color: getTextColor(type) }]}>
                        {message}
                    </Text>
                    <TouchableOpacity style={styles.closeButton} onPress={onClose}>
                        <Text style={styles.closeButtonText}>Tamam</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    centeredView: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    modalView: {
        margin: 20,
        borderRadius: 20,
        padding: 15,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },
    modalText: {
        marginBottom: 15,
        textAlign: 'center',
        fontSize: 18,
        fontWeight: 'bold',
    },
    closeButton: {
        backgroundColor: '#333',
        borderRadius: 10,
        padding: 10,
        elevation: 2,
    },
    closeButtonText: {
        color: 'white',
        fontWeight: 'bold',
        textAlign: 'center',
    },
});

export default ConnectionStatusModal;