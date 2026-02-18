import React, { useEffect, useState, useCallback } from "react";
import {
  StyleSheet,
  View,
  FlatList,
  RefreshControl,
  Text,
  ActivityIndicator,
  TextInput,
  Modal,
  Button,
  Alert
} from "react-native";
import * as SecureStore from "expo-secure-store";
import BadgerCard from "../helper/BadgerCard";

function BadgerChatroomScreen({ route }) {
  const { chatroom, isGuest } = route.params;
  const [messages, setMessages] = useState([]);
  const [currentUser, setCurrentUser] = useState("");
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  // Get current logged-in user (if not guest)
  const fetchCurrentUser = async () => {
    try {
      const token = await SecureStore.getItemAsync("userToken");
      if (!token) return;

      const res = await fetch("https://cs571api.cs.wisc.edu/rest/s25/hw9/whoami", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "X-CS571-ID": "bid_6c9856d6796ac3d3c45248655a287f86f9f881bbb110fd9396df656a772bc4f8",
          Authorization: `Bearer ${token}`
        }
      });

      if (res.ok) {
        const data = await res.json();
        setCurrentUser(data.user.username);
      }
    } catch (err) {
      Alert.alert("Error", "Could not fetch user info.");
    }
  };

  // Load all messages in this chatroom
  const fetchMessages = async () => {
    try {
      const headers = {
        "Content-Type": "application/json",
        "X-CS571-ID": "bid_6c9856d6796ac3d3c45248655a287f86f9f881bbb110fd9396df656a772bc4f8"
      };
      if (!isGuest) {
        const token = await SecureStore.getItemAsync("userToken");
        if (token) headers.Authorization = `Bearer ${token}`;
      }

      const res = await fetch(
        `https://cs571api.cs.wisc.edu/rest/s25/hw9/messages?chatroom=${encodeURIComponent(chatroom)}`,
        { method: "GET", headers }
      );

      if (res.ok) {
        const data = await res.json();
        setMessages(data.messages || []);
      }
    } catch (err) {
      Alert.alert("Error", "Failed to load messages.");
    } finally {
      setLoading(false);
    }
  };

  // Delete a post (only if current user is author)
  const deletePost = async (postId) => {
    try {
      const token = await SecureStore.getItemAsync("userToken");
      if (!token) {
        Alert.alert("Error", "Missing auth token.");
        return;
      }
      const res = await fetch(
        `https://cs571api.cs.wisc.edu/rest/s25/hw9/messages?id=${postId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
            "X-CS571-ID": "bid_6c9856d6796ac3d3c45248655a287f86f9f881bbb110fd9396df656a772bc4f8"
          }
        }
      );

      if (res.ok) {
        Alert.alert("Post deleted");
        fetchMessages();
      } else {
        Alert.alert("Error", "Failed to delete post");
      }
    } catch {
      Alert.alert("Error", "Could not delete post");
    }
  };

  // Create a new post (only if logged in)
  const createPost = async () => {
    try {
      const token = await SecureStore.getItemAsync("userToken");
      if (!token) {
        Alert.alert("Error", "Missing auth token");
        return;
      }
      const res = await fetch(
        `https://cs571api.cs.wisc.edu/rest/s25/hw9/messages?chatroom=${encodeURIComponent(chatroom)}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-CS571-ID": "bid_6c9856d6796ac3d3c45248655a287f86f9f881bbb110fd9396df656a772bc4f8",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({ title, content: body })
        }
      );

      if (res.ok) {
        Alert.alert("Post created successfully");
        setTitle("");
        setBody("");
        setModalVisible(false);
        fetchMessages();
      } else {
        Alert.alert("Error", "Could not post message");
      }
    } catch {
      Alert.alert("Error", "Unexpected error occurred");
    }
  };

  useEffect(() => {
    if (!isGuest) fetchCurrentUser();
    fetchMessages();
  }, []);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    fetchMessages().then(() => setRefreshing(false));
  }, []);

  const renderMessage = ({ item }) => {
    const dt = new Date(item.created);
    return (
      <BadgerCard style={styles.messageCard}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.subtitle}>
          by {item.poster} | Posted on {dt.toLocaleDateString()} at {dt.toLocaleTimeString()}
        </Text>
        <Text style={styles.content}>{item.content}</Text>
        {!isGuest && item.poster === currentUser && (
          <View style={styles.buttonContainer}>
            <Button title="DELETE" color="red" onPress={() => deletePost(item.id)} />
          </View>
        )}
      </BadgerCard>
    );
  };

  return (
    <View style={styles.container}>
      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="medium" color="blue" />
          <Text>Loading messages...</Text>
        </View>
      ) : (
        <FlatList
          data={messages}
          renderItem={renderMessage}
          keyExtractor={(item) => item.id.toString()}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        />
      )}

      {!isGuest && (
        <View style={styles.addPostButtonWrapper}>
          <Button title="Add Post" color="red" onPress={() => setModalVisible(true)} />
        </View>
      )}

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>Create A Post</Text>

            <Text style={styles.inputLabel}>Title</Text>
            <TextInput style={styles.input} value={title} onChangeText={setTitle} />

            <Text style={styles.inputLabel}>Body</Text>
            <TextInput
              style={[styles.input, styles.bodyInput]}
              value={body}
              onChangeText={setBody}
              multiline
            />

            <View style={styles.buttonContainer}>
              <View style={styles.buttonWrapper}>
                <Button title="Cancel" color="red" onPress={() => setModalVisible(false)} />
              </View>
              <View style={styles.buttonWrapper}>
                <Button
                  title="CREATE POST"
                  color={title && body ? "red" : "white"}
                  onPress={createPost}
                  disabled={!title || !body}
                />
              </View>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

export default BadgerChatroomScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center"
  },
  loadingContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center"
  },
  messageCard: {
    marginVertical: 12,
    marginHorizontal: 8,
    padding: 15,
    backgroundColor: "white",
    shadowOpacity: 0.5,
    shadowRadius: 5
  },
  title: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 5
  },
  subtitle: {
    fontSize: 12,
    color: "gray",
    marginBottom: 10
  },
  content: {
    fontSize: 16,
    color: "black"
  },
  input: {
    padding: 10,
    borderColor: "grey",
    borderWidth: 3,
    borderRadius: 7,
    marginBottom: 12,
    fontSize: 12
  },
  bodyInput: {
    height: 100,
    textAlignVertical: "top"
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    alignItems: "center",
    justifyContent: "center"
  },
  modalContainer: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 25
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "800",
    marginBottom: 20,
    textAlign: "center"
  },
  inputLabel: {
    fontSize: 14,
    marginBottom: 4
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between"
  },
  buttonWrapper: {
    marginHorizontal: 5
  },
  addPostButtonWrapper: {
    margin: 8
  }
});

/*
Sources:
- Expo SecureStore: https://docs.expo.dev/versions/latest/sdk/securestore/
- React Native Modal & FlatList: https://reactnative.dev/docs/modal
- Date.toLocaleString examples: https://developer.mozilla.org/
*/
