import React, { useContext, useEffect, useState } from 'react';
import { View, Switch, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PreferencesContext } from '../BadgerNews';

const BadgerPreferencesScreen = () => {
  // Use context values https://reactjs.org/docs/hooks-reference.html#usecontext
  const { Ppreferences, setPpreferences } = useContext(PreferencesContext);
  // Local tag state  
  const [tags, setTags] = useState([]);
  // Loading state init  
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    // Fetch tags list https://www.geeksforgeeks.org/fetch-api-in-javascript/
    fetch('https://cs571api.cs.wisc.edu/rest/s25/hw8/articles', {
      headers: { "X-CS571-ID": "bid_6c9856d6796ac3d3c45248655a287f86f9f881bbb110fd9396df656a772bc4f8" }
    })
      .then(response => response.json())
      .then(data => {
        // Build tag set  
        const fetchedTags = new Set(data.flatMap(article => article.tags));
        setTags([...fetchedTags]);
        // Set missing prefs true  
        fetchedTags.forEach(tag => {
          if (Ppreferences[tag] === undefined) {
            setPpreferences(oldPpreferences => ({ ...oldPpreferences, [tag]: true }));
          }
        });
        setLoading(false);
      })
      .catch(error => {
        // Log tag fetch error  
        console.error('Error fetching tags', error);
        setLoading(false);
      });
  }, []);

  // Toggle preference switch https://reactjs.org/docs/handling-events.html
  const toggleSwitch = tag => {
    setPpreferences(oldPpreferences => ({ ...oldPpreferences, [tag]: !oldPpreferences[tag] }));
  };

  if (loading) return <ActivityIndicator size="medium" color="#white" />;

  return (
    console.log("Finally the screen is loaded"),
    <SafeAreaView style={styles.container}>
      {tags.map(tag => (
        <View key={tag} style={styles.switchRow}>
          <Text style={styles.label}>
            Currently {Ppreferences[tag] ? "visible" : "not visible"} <Text style={{ fontWeight: 'bold' }}>{tag}</Text> articles.
          </Text>
          <Switch
            trackColor={{ false: "dark grey", true: "red" }}
            thumbColor={Ppreferences[tag] ? "white" : "light grey"}
            onValueChange={() => toggleSwitch(tag)}
            value={Ppreferences[tag]}
          />
        </View>
      ))}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'light grey', alignItems: 'center', justifyContent: 'center', padding: 12 },
  switchRow: { padding: 12, alignItems: 'center', flexDirection: 'row', justifyContent: 'center', width: '95%', borderWidth: 1 },
  label: { flex: 1, fontSize: 14, padding: 14 }
});

export default BadgerPreferencesScreen;
