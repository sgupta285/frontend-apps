import { NavigationContainer } from '@react-navigation/native';
import React, { useEffect, useState, createContext } from 'react';
import BadgerTabs from './navigation/BadgerTabs';

// Create global context https://www.geeksforgeeks.org/react-createcontext-hook/
export const PreferencesContext = createContext();

export default function BadgerNews() {
  // Init state prefs object https://reactjs.org/docs/hooks-state.html
  const [Ppreferences, setPpreferences] = useState({});

  useEffect(() => {
    // Fetch article tags from API https://www.geeksforgeeks.org/fetch-api-in-javascript/
    const fetchViaPref = async () => {
      try {
        // API fetch call  
        const response = await fetch(
          "https://cs571api.cs.wisc.edu/rest/s25/hw8/articles",
          { headers: { 'X-CS571-ID': 'bid_6c9856d6796ac3d3c45248655a287f86f9f881bbb110fd9396df656a772bc4f8' } }
        );
        // Parse JSON response  
        const data = await response.json();
        // Create tag set  
        const tags = new Set(data.flatMap(article => article.tags));
        // Initialize prefs true  
        const preference = Array.from(tags).reduce((acc, tag) => ({ ...acc, [tag]: true }), {});
        setPpreferences(preference);
      } catch (error) {
        // Log fetch error  
        console.error("Error", error);
      }
    };

    // Call fetch function  
    fetchViaPref();
  }, []);

  return (
    // Provide global context  
    <PreferencesContext.Provider value={{ Ppreferences, setPpreferences }}>
      <NavigationContainer>
        <BadgerTabs />
      </NavigationContainer>
    </PreferencesContext.Provider>
  );
}