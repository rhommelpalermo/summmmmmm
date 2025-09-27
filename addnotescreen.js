import { 
  StyleSheet, 
  Text, 
  View, 
  TouchableOpacity, 
  Image, 
  TextInput, 
  ScrollView, 
  Alert, 
  Animated, 
  Easing 
} from 'react-native';
import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AntDesign, Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";
import { addNote, summarizeText } from './api'; // Import addNote and summarizeText

function AddNoteScreen({ navigation }) {
  const [title, setTitle] = useState("");
  const [note, setNote] = useState("");
  const [isPinned, setIsPinned] = useState(false);
  const rotation = useState(new Animated.Value(0))[0];

  const handlePin = () => {
    setIsPinned(!isPinned);
    Animated.timing(rotation, {
      toValue: isPinned ? 0 : 1,
      duration: 300,
      easing: Easing.ease,
      useNativeDriver: true,
    }).start();
  };

  const handleSaveNote = async () => {
    if (!title.trim() || !note.trim()) {
      Alert.alert("Error", "Title and note content cannot be empty.");
      return;
    }
    try {
      await addNote(title, note); // Call the API to add the note
      Alert.alert("Success", "Note saved successfully!");
      navigation.navigate("Notes"); // Navigate back to the main notes screen
    } catch (error) {
      console.error("Error saving note:", error);
      Alert.alert("Error", "Failed to save note.");
    }
  };

  const handleBack = () => {
    Alert.alert("Save Note", "Do you want to save the note?", [
      { text: "Yes", onPress: handleSaveNote },
      { text: "No", style: "cancel", onPress: () => navigation.navigate("Notes") },
      { text: "Cancel" },
    ]);
  };

  const handleSummarizeAI = async () => {
    if (!note.trim()) {
      Alert.alert("Error", "Please type some text to summarize.");
      return;
    }
    try {
      const summary = await summarizeText(note);
      Alert.alert("Summarize Result", summary);
    } catch (error) {
      console.error("Error summarizing text:", error);
      Alert.alert("Error", "Failed to summarize text. Please try again later.");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Top Layout */}
      <View style={styles.toplayout}>     
        <TouchableOpacity style={styles.iconButton} onPress={() => navigation.openDrawer()}>
          <MaterialCommunityIcons name="dots-horizontal" size={35} color="black" />
        </TouchableOpacity>
        <Image source={require("../assets/sumnotes.png")} style={styles.logo} />
      </View>

      <View style={{ height: 3, backgroundColor: "#585757ff", marginHorizontal: 5, borderRadius: 2}} />

      <View style={{flexDirection: 'row', alignItems: 'center', padding: 10}}>
        <TouchableOpacity onPress={handleBack}>
          <Ionicons name="chevron-back" size={40} color="black"/>
        </TouchableOpacity>

        <TouchableOpacity style={styles.iconpin} onPress={handlePin}>
          <Animated.View style={{
              transform: [{
                rotate: rotation.interpolate({
                  inputRange: [0, 1],
                  outputRange: ['0deg', '-45deg']
                })
              }]
            }}>
            <AntDesign name="pushpin" size={30} color={isPinned ? "black" : "#fff"} />
          </Animated.View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.iconSummarizeAI} onPress={handleSummarizeAI}>
          <Text style={{fontSize: 16, fontWeight: 'bold', color: 'black'}}>
            Summarize AI
          </Text>
        </TouchableOpacity>
      </View>

      {/* Title */}
      <TextInput
        style={styles.input}
        placeholder='Title'
        value={title}
        onChangeText={setTitle}
      />

      <View style={{ height: 2, backgroundColor: "#ccc", marginHorizontal: 20, borderRadius: 2}} />

      {/* Notes Area */}
      <ScrollView>
        <TextInput
          style={{ fontSize: 18, padding: 20, color: 'black' }}
          placeholder="Start typing your note..."
          multiline
          value={note}
          onChangeText={setNote}
        />
      </ScrollView>

      {/* Bottom Layout */}
      <View style={styles.bottomlayout}>
        <TouchableOpacity style={styles.iconsave} onPress={handleSaveNote}>
          <Text style={{fontSize: 18, fontWeight: 'bold', color: 'black'}}>
            Save
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.iconSummarizeAI} onPress={handleSummarizeAI}>
          <Text style={{fontSize: 16, fontWeight: 'bold', color: 'black'}}>
            Summarize AI
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.icontrash}>
          <MaterialCommunityIcons name="delete-outline" size={30} color="black" />
        </TouchableOpacity>
      </View>

      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

export default AddNoteScreen;

const styles = StyleSheet.create({
  container: { flex: 1 },
  toplayout: {
    flexDirection: "row",
    alignItems: "center",
    height: 70,
    paddingLeft: 10,
    paddingRight: 10,
    backgroundColor: "#fff",   
  },
  iconButton: {
    backgroundColor: "#b7b7b7",
    borderRadius: 9,
    height: 50,
    width: 50,
    justifyContent: "center",
    alignItems: "center",
  },
  logo: {
    width: 50,
    height: 50,
    borderRadius: 8,
    marginLeft: "68%",
  },
  iconpin: {
    backgroundColor: "#b7b7b7",
    borderRadius: 9,
    height: 50,
    width: 50,
    marginLeft: "25%",
    marginRight: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  iconSummarizeAI: {
    backgroundColor: "#b7b7b7",
    borderRadius: 9,
    height: 50,
    width: 150,
    justifyContent: "center",
    alignItems: "center",
  },
  input: {
    fontSize: 30,
    fontWeight: 'bold',
    padding: 20,
    color: 'black',
  },
  iconsave: {
    backgroundColor: "#b7b7b7",
    borderRadius: 20,
    height: 50,
    width: 100,
    margin: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  icontrash: {
    backgroundColor: "#b7b7b7",
    borderRadius: 9,
    height: 50,
    width: 50,
    marginLeft: "5%",
    justifyContent: "center",
    alignItems: "center",
  },
  bottomlayout: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
  },
});
