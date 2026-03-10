import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";

export default function Profile({ navigation }: any) {

  const user = {
    name: "John Doe",
    email: "john.doe@example.com",
    photo_url: "https://via.placeholder.com/100"
  };

  return (
    <View style={styles.container}>

      <Image
        source={{ uri: user.photo_url }}
        style={styles.avatar}
      />

      <Text style={styles.name}>
        {user.name}'s Profile
      </Text>

      <Text style={styles.email}>
        {user.email}
      </Text>

      <TouchableOpacity onPress={() => navigation.navigate("Home")}>
        <Text style={styles.link}>
          Go to Home Screen
        </Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({

  container:{
    flex:1,
    justifyContent:"center",
    alignItems:"center",
    backgroundColor:"#f2f2f2"
  },

  avatar:{
    width:100,
    height:100,
    borderRadius:50,
    marginBottom:15
  },

  name:{
    fontWeight:"bold",
    fontSize:16
  },

  email:{
    marginTop:4,
    color:"#444"
  },

  link:{
    marginTop:10,
    color:"#2e7df6",
    fontSize:15
  }

});