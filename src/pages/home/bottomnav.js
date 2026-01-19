import React, { useState, useEffect, useRef } from 'react';
import {
  StyleSheet,
  View,
  TouchableOpacity,
  Text,
  Animated,
  Platform,
  Dimensions,
  Easing,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';
import HomeScreen from './home';
import Services from './services';
import GigsScreen from './gigs';
const { width } = Dimensions.get('window');

const BottomNavigation = () => {
  const [activeTab, setActiveTab] = useState('home');
  
  // Simplified animation refs
  const iconScaleAnims = useRef(
    ['home', 'services', 'gig', 'message', 'profile'].reduce((acc, tab) => {
      acc[tab] = new Animated.Value(1);
      return acc;
    }, {})
  ).current;

  const labelOpacityAnims = useRef(
    ['home', 'services', 'gig', 'message', 'profile'].reduce((acc, tab) => {
      acc[tab] = new Animated.Value(1);
      return acc;
    }, {})
  ).current;

  const backgroundPosition = useRef(new Animated.Value(0)).current;
  const backgroundScale = useRef(new Animated.Value(1)).current;

  const tabs = [
    {
      id: 'home',
      label: 'Home',
      icon: 'home',
      iconOutline: 'home-outline',
    },
    {
      id: 'services',
      label: 'Services',
      icon: 'grid',
      iconOutline: 'grid-outline',
    },
    {
      id: 'gig',
      label: 'Gigs',
      icon: 'briefcase',
      iconOutline: 'briefcase-outline',
    },
    {
      id: 'message',
      label: 'Messages',
      icon: 'chatbubbles',
      iconOutline: 'chatbubbles-outline',
    },
    {
      id: 'profile',
      label: 'Profile',
      icon: 'person',
      iconOutline: 'person-outline',
    },
  ];

  // Calculate tab positions for background animation
  const tabPositions = useRef({}).current;
  
  const updateTabPosition = (tabId, x) => {
    tabPositions[tabId] = x;
  };

  const animateTabChange = (newTab) => {
    const tabWidth = width / tabs.length;
    const targetPosition = tabs.findIndex(tab => tab.id === newTab) * tabWidth;

    // Reset all icon scales
    tabs.forEach(tab => {
      Animated.spring(iconScaleAnims[tab.id], {
        toValue: tab.id === newTab ? 1.15 : 1,
        useNativeDriver: true,
        tension: 300,
        friction: 5,
      }).start();
    });

    // Animate background position
    Animated.parallel([
      Animated.spring(backgroundPosition, {
        toValue: targetPosition,
        useNativeDriver: true,
        tension: 100,
        friction: 10,
      }),
      Animated.sequence([
        Animated.spring(backgroundScale, {
          toValue: 1.1,
          useNativeDriver: true,
          tension: 200,
          friction: 3,
        }),
        Animated.spring(backgroundScale, {
          toValue: 1,
          useNativeDriver: true,
          tension: 200,
          friction: 3,
        }),
      ]),
    ]).start();

    // Animate labels
    tabs.forEach(tab => {
      Animated.timing(labelOpacityAnims[tab.id], {
        toValue: tab.id === newTab ? 1 : 0.7,
        duration: 200,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }).start();
    });
  };

  useEffect(() => {
    animateTabChange(activeTab);
  }, [activeTab]);

  const handleTabPress = (tabId) => {
    // Quick feedback animation
    Animated.sequence([
      Animated.timing(iconScaleAnims[tabId], {
        toValue: 0.8,
        duration: 80,
        useNativeDriver: true,
      }),
      Animated.timing(iconScaleAnims[tabId], {
        toValue: 1.2,
        duration: 120,
        useNativeDriver: true,
      }),
    ]).start();

    setTimeout(() => {
      setActiveTab(tabId);
    }, 100);
  };

  const renderScreen = () => {
    switch (activeTab) {
      case 'home':
        return <HomeScreen />;
      case 'services':
        return <Services />;
      case 'gig':
        return <GigsScreen />;
      case 'message':
        return (
          <View style={styles.screen}>
            <Text style={styles.screenText}>Messages Screen</Text>
          </View>
        );
      case 'profile':
        return (
          <View style={styles.screen}>
            <Text style={styles.screenText}>Profile Screen</Text>
          </View>
        );
      default:
        return <HomeScreen />;
    }
  };

  const NavItem = ({ tab }) => {
    const isActive = activeTab === tab.id;
    const tabWidth = width / tabs.length;

    return (
      <TouchableOpacity
        style={[styles.navItem, { width: tabWidth }]}
        onPress={() => handleTabPress(tab.id)}
        activeOpacity={0.7}
      >
        <View 
          style={styles.navItemContent}
          onLayout={(event) => {
            const { x } = event.nativeEvent.layout;
            updateTabPosition(tab.id, x);
          }}
        >
          <Animated.View
            style={[
              styles.iconContainer,
              {
                transform: [{ scale: iconScaleAnims[tab.id] }],
              },
            ]}
          >
            <Ionicons
              name={isActive ? tab.icon : tab.iconOutline}
              size={24}
              color={isActive ? Colors.primary : Colors.gray}
            />
            
            {/* Message badge */}
            {tab.id === 'message' && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>3</Text>
              </View>
            )}
          </Animated.View>

          <Animated.Text
            style={[
              styles.navText,
              isActive && styles.activeNavText,
              {
                opacity: labelOpacityAnims[tab.id],
                transform: [{ translateY: isActive ? -1 : 0 }],
              },
            ]}
            numberOfLines={1}
          >
            {tab.label}
          </Animated.Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      {/* Main Screen Content */}
      <View style={styles.screenContainer}>
        {renderScreen()}
      </View>

      {/* Bottom Navigation Bar */}
      <View style={styles.bottomNavContainer}>
        {/* Animated Background */}
        <Animated.View
          style={[
            styles.activeBackground,
            {
              width: width / tabs.length,
              transform: [
                { translateX: backgroundPosition },
                { scale: backgroundScale },
              ],
            },
          ]}
        />
        
        <View style={styles.bottomNav}>
          {tabs.map((tab) => (
            <NavItem key={tab.id} tab={tab} />
          ))}
        </View>
        
        {/* Safe area for iOS */}
        {Platform.OS === 'ios' && <View style={styles.safeArea} />}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background || '#f8f9fa',
  },
  screenContainer: {
    flex: 1,
  },
  screen: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.background || '#f8f9fa',
  },
  screenText: {
    fontSize: 24,
    fontWeight: '600',
    color: '#2c3e50',
  },
  bottomNavContainer: {
    backgroundColor: 'transparent',
    position: 'relative',
  },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: Colors.white || '#ffffff',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        paddingBottom: 20,
      },
      android: {
        elevation: 16,
        shadowColor: '#000',
      },
    }),
  },
  navItem: {
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
  },
  navItemContent: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconContainer: {
    position: 'relative',
    marginBottom: 4,
    alignItems: 'center',
    justifyContent: 'center',
    width: 32,
    height: 32,
  },
  activeBackground: {
    position: 'absolute',
    top: 8,
    height: 44,
    backgroundColor: Colors.primary + '10' || 'rgba(255, 107, 107, 0.06)',
    borderRadius: 12,
    marginHorizontal: 6,
  },
  badge: {
    position: 'absolute',
    top: -2,
    right: -6,
    backgroundColor: '#ff4757',
    borderRadius: 8,
    minWidth: 16,
    height: 16,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
    borderWidth: 1.5,
    borderColor: Colors.white || '#ffffff',
  },
  badgeText: {
    color: '#ffffff',
    fontSize: 9,
    fontWeight: '800',
  },
  navText: {
    fontSize: 11,
    color: Colors.gray || '#7f8c8d',
    fontWeight: '600',
    letterSpacing: -0.2,
  },
  activeNavText: {
    color: Colors.primary || '#ff6b6b',
    fontWeight: '700',
  },
  safeArea: {
    height: 20,
    backgroundColor: Colors.white || '#ffffff',
  },
});

export default BottomNavigation;