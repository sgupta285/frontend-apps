import React, { useEffect, useState, useRef, useContext } from 'react';
import { View, FlatList, Image, Text, StyleSheet, TouchableOpacity, Animated, ActivityIndicator } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { Card } from 'react-native-paper';
import { PreferencesContext } from '../BadgerNews';
import { Linking, Pressable } from 'react-native';

const BadgerNewsScreen = ({ navigation }) => {
  // Use context prefs https://reactjs.org/docs/hooks-reference.html#usecontext
  const { Ppreferences } = useContext(PreferencesContext);
  // Local state articles  
  const [articles, setArticles] = useState([]);
  // Selected article state  
  const [selectedArticle, setSelectedArticle] = useState(null);
  // Loading indicator state  
  const [loading, setLoading] = useState(true);
  // Animation ref init https://reactnative.dev/docs/animated
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Only fetch summaries  
    if (!selectedArticle) {
      setLoading(true);
      // Fetch article summaries  
      fetch('https://cs571api.cs.wisc.edu/rest/s25/hw8/articles', {
        headers: { 
          "X-CS571-ID": "bid_6c9856d6796ac3d3c45248655a287f86f9f881bbb110fd9396df656a772bc4f8"
        }
      })
        .then(response => response.json())
        .then(data => { setArticles(data); setLoading(false); })
        .catch(error => { console.error('Error fetching data!', error); setLoading(false); });
    }
  }, [selectedArticle]);

  // Fetch full article details  
  const fetchArticleDetails = articleId => {
    setLoading(true);
    // API detail call  
    fetch(`https://cs571api.cs.wisc.edu/rest/s25/hw8/article?id=${articleId}`, {
      headers: { 
        "X-CS571-ID": "bid_6c9856d6796ac3d3c45248655a287f86f9f881bbb110fd9396df656a772bc4f8"
      }
    })
      .then(response => response.json())
      .then(data => {
        setSelectedArticle(data);
        setLoading(false);
        // Trigger fade animation  
        Animated.timing(fadeAnim, { toValue: 1, duration: 50, useNativeDriver: true }).start();
      })
      .catch(error => { console.error('Error fetching article details', error); setLoading(false); });
  };

  useEffect(() => {
    // Update header based on state  
    if (selectedArticle) {
      navigation.setOptions({
        headerTitle: 'Article',
        headerLeft: () => (
          <TouchableOpacity style={{ paddingLeft: 8 }} onPress={() => setSelectedArticle(null)}>
            <Ionicons name="arrow-back-outline" size={30} color="black" />
          </TouchableOpacity>
        )
      });
    } else {
      navigation.setOptions({ headerTitle: 'News', headerLeft: null });
    }
  }, [selectedArticle, navigation]);

  if (loading) {
    // Show loading view  
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="medium" color="blue" />
        <Text> The content is loading!</Text>
      </View>
    );
  }

  // Filter articles by prefs  
  const filteredArticles = articles.filter(article =>
    article.tags.every(tag => Ppreferences[tag] !== false)
  );

  return selectedArticle ? (
    // Render article details  
    <Animated.ScrollView style={{ opacity: fadeAnim }}>
      <Image
        source={{ uri: `https://raw.githubusercontent.com/CS571-S25/hw8-api-static-content/main/${selectedArticle.img}` }}
        style={styles.image}
      />
      <Text style={styles.title}>{selectedArticle.title}</Text>
      <Text style={styles.author}>
        By: {selectedArticle.author} on {selectedArticle.posted}
      </Text>
      <Text style={styles.body}>{selectedArticle.body.join('\n\n')}</Text>
      <Pressable onPress={() => Linking.openURL(selectedArticle.url)}>
        <Text style={styles.linkText}>Read full article here.</Text>
      </Pressable>
    </Animated.ScrollView>
  ) : (
    // Render article list  
    <View style={styles.container}>
      {filteredArticles.length > 0 ? (
        <FlatList
          data={filteredArticles}
          keyExtractor={item => item.id.toString()}
          renderItem={({ item }) => (
            <TouchableOpacity onPress={() => fetchArticleDetails(item.fullArticleId)}>
              <Card style={styles.newsCard}>
                <Card.Cover
                  source={{ uri: `https://raw.githubusercontent.com/CS571-S25/hw8-api-static-content/main/${item.img}` }}
                  style={styles.newsImage}
                />
                <Card.Content>
                  <Text style={styles.newsTitle}>{item.title}</Text>
                </Card.Content>
              </Card>
            </TouchableOpacity>
          )}
        />
      ) : (
        <Text style={styles.noArticlesText}>No articles! Please select at least one preference.</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { textAlign: 'center', fontSize: 20, fontWeight: 'bold', marginBottom: 15 },
  body: { padding: 12, fontSize: 12, lineHeight: 25 },
  author: { fontSize: 12, color: 'black', marginBottom: 7, textAlign: 'center', fontWeight: 'bold' },
  image: { width: '105%', height: 250, marginBottom: 15 },
  newsCard: { margin: 10, backgroundColor: 'white', borderRadius: 10, padding: 10 },
  newsImage: { width: '100%', height: 200, borderRadius: 10 },
  newsTitle: { marginTop: 10, fontSize: 18, fontWeight: 'bold' },
  noArticlesText: { fontSize: 16, justifyContent: 'center', textAlign: 'center', marginTop: 20, color: 'black' },
  linkText: { marginTop: 1, color: 'blue', fontSize: 14, textAlign: 'center', marginBottom: 15 }
});

export default BadgerNewsScreen;
