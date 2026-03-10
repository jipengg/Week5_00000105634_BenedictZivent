import { View, Text, Button } from "react-native";

export default function Home({ navigation }: any) {
  return (
    <View style={{ flex:1, justifyContent:"center", alignItems:"center" }}>

      <Text>Home Page</Text>

      <Button
        title="Go to User List Page"
        onPress={() => navigation.navigate("UserList")}
      />

    </View>
  );
}