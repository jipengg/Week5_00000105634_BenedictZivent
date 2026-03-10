import { View, Text, Image, TouchableOpacity, StyleSheet, ScrollView, Modal, Alert } from "react-native";
import { useState } from "react";
import users from "../data.json";

import curryImg from '../assets/images/curry.jpg';
import durantImg from '../assets/images/durant.jpg';
import irvingImg from '../assets/images/irving.jpg';
import jamesImg from '../assets/images/james nangis.jpg';
import jordanImg from '../assets/images/michael jordan.jpg';
import kahwiImg from '../assets/images/kahwi.jpg';
import klayImg from '../assets/images/klay.jpg';
import lameloImg from '../assets/images/lamelo.jpg';

const imageMap = {
  'curry.jpg': curryImg,
  'durant.jpg': durantImg,
  'irving.jpg': irvingImg,
  'james nangis.jpg': jamesImg,
  'michael jordan.jpg': jordanImg,
  'kahwi.jpg': kahwiImg,
  'klay.jpg': klayImg,
  'lamelo.jpg': lameloImg,
};

export default function UserList({ navigation }: any) {
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const openModal = (user: any) => {
    setSelectedUser(user);
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
    setSelectedUser(null);
  };

  return (
    <ScrollView style={styles.container}>
      {users.map((user: any, index: number) => (
        <TouchableOpacity
          key={index}
          style={styles.card}
          onPress={() => openModal(user)}
        >
          <Image
            source={imageMap[user.photo_url] || { uri: "https://via.placeholder.com/100" }}
            style={styles.avatar}
          />
          <View>
            <Text style={styles.name}>{user.name}</Text>
            <Text style={styles.email}>{user.email}</Text>
          </View>
        </TouchableOpacity>
      ))}

      {selectedUser && (
        <Modal
          animationType="slide"
          transparent={true}
          visible={modalVisible}
          onRequestClose={closeModal}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Image
                source={imageMap[selectedUser.photo_url] || { uri: "https://via.placeholder.com/100" }}
                style={styles.modalAvatar}
              />
              <Text style={styles.modalName}>{selectedUser.name}'s Profile</Text>
              <Text style={styles.modalEmail}>{selectedUser.email}</Text>
              <TouchableOpacity style={styles.closeButton} onPress={closeModal}>
                <Text style={styles.closeText}>Close</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container:{
    flex:1,
    backgroundColor:"#f2f2f2",
    padding:20
  },

  card:{
    flexDirection:"row",
    alignItems:"center",
    backgroundColor:"#1E1E2D",
    padding:15,
    borderRadius:15,
    marginBottom:15,
    shadowColor:"#000",
    shadowOpacity:0.2,
    shadowRadius:4,
    elevation:4
  },

  avatar:{
    width:60,
    height:60,
    borderRadius:30,
    marginRight:15
  },

  name:{
    color:"white",
    fontWeight:"bold",
    fontSize:16
  },

  email:{
    color:"#cfcfcf",
    marginTop:2
  },

  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },

  modalContent: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
    width: '80%',
  },

  modalAvatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 15,
  },

  modalName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  modalEmail: {
    fontSize: 16,
    color: '#666',
    marginBottom: 20,
  },

  closeButton: {
    backgroundColor: '#007bff',
    padding: 10,
    borderRadius: 5,
  },

  closeText: {
    color: 'white',
    fontSize: 16,
  }

});