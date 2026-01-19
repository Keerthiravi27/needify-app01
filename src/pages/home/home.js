import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Image,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  Dimensions,
  StatusBar,
  Animated,
  Easing,
  FlatList,
  RefreshControl,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const { width } = Dimensions.get('window');

const Home = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  
  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  const academicServices = [
    { 
      id: 1, 
      title: 'Math Tutoring', 
      price: '₹20/hr', 
      rating: '4.9',
      deliveryTime: 'Within 2 hours',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCL7GJzg0c79yrZ9Dhjlyw4GPosBNxIqjf7gmJ7q5NVkykyMTMsRMI0x8NQjmryCoKWMJx7_BS872PpuSCzWQh9D2ARYCpKn0vD5jdd5Qc2PfzfqCh27pjadVcCM95F7OqbJ52hZdLBrz9MapJL6NurdXS2fuvbpDMuEM4d-rkoZ4gJ4_qSTGYwudmSC0rUCz3VzL73PkYnHH2QVwEWR_LZXMpe3zdWn1j9W0sFD2Ks6Vg1LyNXuIJdiAdsXn-WXdPCkrbZ8n6LTAs' 
    },
    { 
      id: 2, 
      title: 'Essay Proofreading', 
      price: '₹15/hr', 
      rating: '4.7',
      deliveryTime: 'Within 4 hours',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCQMhRrjLKq-qQJHdZXGTX0dSmtlqiSEKHHlFG-24ICIMdNymC1gguinSrI3TRxGDSVOMa2dJXpVGqvBe54nQTGjpQkgOc5j1uksuY-yhy4UxrAAC4XUgLqYyFcQWRKoBBDRyqqe2ayVNbg-o3gfltEHUbTtOde-cqkKr9g2AN60Wl4ekO7w4sO9fYyfRMhSP_NOEjCnMQBAYWuO6s1-gtxMd-y5R-Desj75KKWFAo116ma05cnDZ6A-MhKeKyTY9jqcSH_cQZI2fI' 
    },
    { 
      id: 3, 
      title: 'Coding Help', 
      price: '₹25/hr', 
      rating: '5.0',
      deliveryTime: 'Within 1 hour',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB5i7mS3Ne2iYTXOct1nyWiZMU2JPTPMtltjTgOgrVEXhFixJoTN1duKAtZv9APQuZBKvJ1SusX4jJdOFunf6WDoUOjOqfy74dzqSTaKxpDoqrc8CnU3rrqDd-EmD0IucYUnQOlOVOm7esxD6gbOmHLBH9WhV-fDZQzJ5DtwERDJp-sTseYhv4PPWxudj9jXqhJsXc2er0EXR-wxv4I_yzAOeJDH5GPH_NPh3KBtEfltWKWlu-ntyOzIFlmmQi-gAG9LvMEya7d5aQ' 
    },
    { 
      id: 4, 
      title: 'Lab Report Writing', 
      price: '₹22/hr', 
      rating: '4.8',
      deliveryTime: 'Within 6 hours',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDBhjkOT3xZHiQtbmqTHAKTAObqqCARh3vQlsKyFiH0145WXscZv1Fpm7i1YX9OfpmhcL8lxEog8yop5Hs4O-8SNXoWw3psYQmOgdYVqx6_LctoarRKxQiwlDKb-wJsiOLKw1xpYH8_U5q5ik5QVjqbkL-cOK87uQKUJrzC9gA6CLJjVNVEtVZjcd6_btvYSB3l63wHlYB6AuNRzB1wJfU_L1FovOZeYuJFR8ENff3TXIpOrcRlfUgziuXezhnj2Oid88xPI2dyjeA' 
    },
  ];

  const campusErrands = [
    { 
      id: 1, 
      title: 'Dorm Moving', 
      price: '₹30/hr', 
      rating: '4.9',
      deliveryTime: 'Within 3 hours',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC248kbM0JUydoNgxsaVmaHeNNBRUHymjbwFKRcOMMr5pbIH7qe_wDM-0wESLNFGMULscVwknUqdhfI_9c09gjYnKs7qj4AYsq6_qpWWm2qv0PmKs-bQiyc_fCeBhcAvaiceFApBX2xTWPoihPLMnKl7hkGicWZh-8PZzVIHt_UfMX7GvknmcWIiBpmNaU3I8kGRdfipMaoY-YMRBbFsRhDXyDWDcyZXHHXbIFX3IY9T3AqY65avnR9_bb_CSYXGea0Ye4Bi0An-ww' 
    },
    { 
      id: 2, 
      title: 'Grocery Pickup', 
      price: '₹10/trip', 
      rating: '4.8',
      deliveryTime: 'Within 1 hour',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAmddDKOBMENqoAiFd58puNnsgrWOXqlZvlqeZdBNy8Exlf9rMwWj1bBep6_wdoKNyYEoL_udcMAg9eM1c19DgFtXTi-m9gPk-lX2qJdiVEABaPeM34lMYauCIOP-bE49S1HSZsHaSjdXvsaFAru5_I2Mv_ZJ9cJVOGOkynBXIZEoKG0ScLgHLHako8kKg0YMlbYQpxqauH_PaQK6feOc1uFzjTumx5z2Ha64h_yEHokoJpK8foHXHZx7nF12ZOVO8ZaGUivbnKOU8' 
    },
    { 
      id: 3, 
      title: 'Laundry Service', 
      price: '₹12/load', 
      rating: '4.7',
      deliveryTime: 'Within 24 hours',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCL7GJzg0c79yrZ9Dhjlyw4GPosBNxIqjf7gmJ7q5NVkykyMTMsRMI0x8NQjmryCoKWMJx7_BS872PpuSCzWQh9D2ARYCpKn0vD5jdd5Qc2PfzfqCh27pjadVcCM95F7OqbJ52hZdLBrz9MapJL6NurdXS2fuvbpDMuEM4d-rkoZ4gJ4_qSTGYwudmSC0rUCz3VzL73PkYnHH2QVwEWR_LZXMpe3zdWn1j9W0sFD2Ks6Vg1LyNXuIJdiAdsXn-WXdPCkrbZ8n6LTAs' 
    },
    { 
      id: 4, 
      title: 'Package Delivery', 
      price: '₹5/pkg', 
      rating: '4.9',
      deliveryTime: 'Within 2 hours',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB5i7mS3Ne2iYTXOct1nyWiZMU2JPTPMtltjTgOgrVEXhFixJoTN1duKAtZv9APQuZBKvJ1SusX4jJdOFunf6WDoUOjOqfy74dzqSTaKxpDoqrc8CnU3rrqDd-EmD0IucYUnQOlOVOm7esxD6gbOmHLBH9WhV-fDZQzJ5DtwERDJp-sTseYhv4PPWxudj9jXqhJsXc2er0EXR-wxv4I_yzAOeJDH5GPH_NPh3KBtEfltWKWlu-ntyOzIFlmmQi-gAG9LvMEya7d5aQ' 
    },
  ];

  const topGigs = [
    {
      id: 1,
      title: 'Resume & Cover Letter Review',
      provider: 'Sarah K.',
      rating: '4.9',
      reviews: 127,
      deliveryTime: '2 hours',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCQMhRrjLKq-qQJHdZXGTX0dSmtlqiSEKHHlFG-24ICIMdNymC1gguinSrI3TRxGDSVOMa2dJXpVGqvBe54nQTGjpQkgOc5j1uksuY-yhy4UxrAAC4XUgLqYyFcQWRKoBBDRyqqe2ayVNbg-o3gfltEHUbTtOde-cqkKr9g2AN60Wl4ekO7w4sO9fYyfRMhSP_NOEjCnMQBAYWuO6s1-gtxMd-y5R-Desj75KKWFAo116ma05cnDZ6A-MhKeKyTY9jqcSH_cQZI2fI',
      profileImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB5i7mS3Ne2iYTXOct1nyWiZMU2JPTPMtltjTgOgrVEXhFixJoTN1duKAtZv9APQuZBKvJ1SusX4jJdOFunf6WDoUOjOqfy74dzqSTaKxpDoqrc8CnU3rrqDd-EmD0IucYUnQOlOVOm7esxD6gbOmHLBH9WhV-fDZQzJ5DtwERDJp-sTseYhv4PPWxudj9jXqhJsXc2er0EXR-wxv4I_yzAOeJDH5GPH_NPh3KBtEfltWKWlu-ntyOzIFlmmQi-gAG9LvMEya7d5aQ',
    },
    {
      id: 2,
      title: 'Calculus II Tutoring Sessions',
      provider: 'Jessica L.',
      rating: '5.0',
      reviews: 89,
      deliveryTime: '1 hour',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCL7GJzg0c79yrZ9Dhjlyw4GPosBNxIqjf7gmJ7q5NVkykyMTMsRMI0x8NQjmryCoKWMJx7_BS872PpuSCzWQh9D2ARYCpKn0vD5jdd5Qc2PfzfqCh27pjadVcCM95F7OqbJ52hZdLBrz9MapJL6NurdXS2fuvbpDMuEM4d-rkoZ4gJ4_qSTGYwudmSC0rUCz3VzL73PkYnHH2QVwEWR_LZXMpe3zdWn1j9W0sFD2Ks6Vg1LyNXuIJdiAdsXn-WXdPCkrbZ8n6LTAs',
      profileImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDBhjkOT3xZHiQtbmqTHAKTAObqqCARh3vQlsKyFiH0145WXscZv1Fpm7i1YX9OfpmhcL8lxEog8yop5Hs4O-8SNXoWw3psYQmOgdYVqx6_LctoarRKxQiwlDKb-wJsiOLKw1xpYH8_U5q5ik5QVjqbkL-cOK87uQKUJrzC9gA6CLJjVNVEtVZjcd6_btvYSB3l63wHlYB6AuNRzB1wJfU_L1FovOZeYuJFR8ENff3TXIpOrcRlfUgziuXezhnj2Oid88xPI2dyjeA',
    },
    {
      id: 3,
      title: 'Event Photography',
      provider: 'Mike R.',
      rating: '4.8',
      reviews: 203,
      deliveryTime: '24 hours',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAmddDKOBMENqoAiFd58puNnsgrWOXqlZvlqeZdBNy8Exlf9rMwWj1bBep6_wdoKNyYEoL_udcMAg9eM1c19DgFtXTi-m9gPk-lX2qJdiVEABaPeM34lMYauCIOP-bE49S1HSZsHaSjdXvsaFAru5_I2Mv_ZJ9cJVOGOkynBXIZEoKG0ScLgHLHako8kKg0YMlbYQpxqauH_PaQK6feOc1uFzjTumx5z2Ha64h_yEHokoJpK8foHXHZx7nF12ZOVO8ZaGUivbnKOU8',
      profileImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB5i7mS3Ne2iYTXOct1nyWiZMU2JPTPMtltjTgOgrVEXhFixJoTN1duKAtZv9APQuZBKvJ1SusX4jJdOFunf6WDoUOjOqfy74dzqSTaKxpDoqrc8CnU3rrqDd-EmD0IucYUnQOlOVOm7esxD6gbOmHLBH9WhV-fDZQzJ5DtwERDJp-sTseYhv4PPWxudj9jXqhJsXc2er0EXR-wxv4I_yzAOeJDH5GPH_NPh3KBtEfltWKWlu-ntyOzIFlmmQi-gAG9LvMEya7d5aQ',
    },
  ];

  const ServiceCard = ({ item }) => {
    const cardAnim = useRef(new Animated.Value(0)).current;
    
    useEffect(() => {
      Animated.spring(cardAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }).start();
    }, []);

    return (
      <Animated.View 
        style={[
          styles.serviceCard,
          {
            opacity: cardAnim,
            transform: [{ scale: cardAnim }]
          }
        ]}
      >
        <TouchableOpacity activeOpacity={0.9}>
          <View style={styles.serviceImageContainer}>
            <Image source={{ uri: item.image }} style={styles.serviceImage} />
            <View style={styles.ratingBadge}>
              <Icon name="star" size={12} color="#FFC107" />
              <Text style={styles.ratingText}>{item.rating}</Text>
            </View>
          </View>
          <View style={styles.serviceInfo}>
            <Text style={styles.serviceTitle} numberOfLines={1}>{item.title}</Text>
            <Text style={styles.servicePrice}>{item.price}</Text>
            <View style={styles.deliveryInfo}>
              <Icon name="access-time" size={12} color="#666" />
              <Text style={styles.deliveryText}>{item.deliveryTime}</Text>
            </View>
          </View>
        </TouchableOpacity>
      </Animated.View>
    );
  };

  const GigCard = ({ item }) => {
    const cardAnim = useRef(new Animated.Value(0)).current;
    
    useEffect(() => {
      Animated.spring(cardAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }).start();
    }, []);

    return (
      <Animated.View 
        style={[
          styles.gigCard,
          {
            opacity: cardAnim,
            transform: [{ scale: cardAnim }]
          }
        ]}
      >
        <TouchableOpacity activeOpacity={0.9}>
          <View style={styles.gigImageContainer}>
            <Image source={{ uri: item.image }} style={styles.gigImage} />
            <View style={styles.deliveryTime}>
              <Text style={styles.deliveryTimeText}>{item.deliveryTime}</Text>
            </View>
          </View>
          <View style={styles.gigContent}>
            <Text style={styles.gigTitle} numberOfLines={2}>{item.title}</Text>
            <View style={styles.gigProviderRow}>
              <Image source={{ uri: item.profileImage }} style={styles.providerImage} />
              <View style={styles.providerInfo}>
                <Text style={styles.providerName}>{item.provider}</Text>
                <View style={styles.ratingContainer}>
                  <Icon name="star" size={14} color="#FFC107" />
                  <Text style={styles.ratingText}>{item.rating}</Text>
                  <Text style={styles.reviewsText}>({item.reviews})</Text>
                </View>
              </View>
            </View>
          </View>
        </TouchableOpacity>
      </Animated.View>
    );
  };

  const StartYourBusinessCard = () => {
    const scaleValue = useRef(new Animated.Value(1)).current;
    
    const handlePressIn = () => {
      Animated.spring(scaleValue, {
        toValue: 0.98,
        useNativeDriver: true,
      }).start();
    };
    
    const handlePressOut = () => {
      Animated.spring(scaleValue, {
        toValue: 1,
        useNativeDriver: true,
      }).start();
    };

    return (
      <View style={styles.startBusinessSection}>
        <Animated.View style={{ transform: [{ scale: scaleValue }] }}>
          <TouchableOpacity 
            style={styles.startBusinessCard}
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
            onPress={() => console.log('Start business pressed')}
            activeOpacity={0.9}
          >
            <View style={styles.startBusinessContent}>
              <View style={styles.startBusinessTextContainer}>
                <Text style={styles.startBusinessTitle}>Start Your Business</Text>
                <Text style={styles.startBusinessSubtitle}>
                  Turn your skills into income. Join our platform as a service provider.
                </Text>
                <TouchableOpacity style={styles.getStartedButton}>
                  <Text style={styles.getStartedText}>Get Started</Text>
                  <Icon name="arrow-forward" size={16} color="#FFFFFF" />
                </TouchableOpacity>
              </View>
              <View style={styles.startBusinessIconContainer}>
                <Icon name="storefront" size={60} color="rgba(154, 185, 115, 0.3)" />
              </View>
            </View>
          </TouchableOpacity>
        </Animated.View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F9FAF7" />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Image
            source={{
              uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBJSJteRQ5KaTLg7nBAgHJbUThrZWP2qtIqYIM64R-Itee7jxyD36YmUeQf3syy474ZqsMl72PuAY0XGPGRZLz6M8eOJC7qEI1PzciaPlOyJt0yuOqLE30qFnwEM1S9x0jBE1hVdZ2NMgSZNx2-BDp19793M9a4bgpzLzU7TS090XuIeUYMjkKJHXtFIdBcuvP7e9itlw85voy4b22n5Q4-cCmtMiYlqaEO8llN9JXjkKBQZjD6sSXL_NAEGkxQjaBbRlM5g_kJ3O0',
            }}
            style={styles.profileImage}
          />
          <View>
            <Text style={styles.greeting}>Hello, Harshul 👋</Text>
            <Text style={styles.location}>
              <Icon name="location-on" size={14} color="#9AB973" />
              University Campus
            </Text>
          </View>
        </View>
        <TouchableOpacity style={styles.notificationButton}>
          <Icon name="notifications" size={24} color="#1A2210" />
        </TouchableOpacity>
      </View>

      <Animated.ScrollView 
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={['#9AB973']}
            tintColor="#9AB973"
          />
        }
        style={{
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }]
        }}
      >
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <View style={styles.searchBar}>
            <Icon name="search" size={24} color="#9AB973" style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search for services or providers..."
              placeholderTextColor="#999"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
        </View>

        {/* Promo Banner */}
        <View style={styles.promoBanner}>
          <View style={styles.promoContent}>
            <View>
              <Text style={styles.promoTitle}>Get 15% off your first service!</Text>
              <Text style={styles.promoSubtitle}>Use code: NEEDIFY15</Text>
              <TouchableOpacity style={styles.promoButton}>
                <Text style={styles.promoButtonText}>Claim Offer</Text>
              </TouchableOpacity>
            </View>
            <Icon name="local-offer" size={80} color="rgba(154, 185, 115, 0.2)" />
          </View>
        </View>

        {/* Top Services Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Academic Services</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={academicServices}
            renderItem={({ item }) => <ServiceCard item={item} />}
            keyExtractor={item => item.id.toString()}
            contentContainerStyle={styles.horizontalScroll}
          />
        </View>

        {/* Campus Services Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Campus Services</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={campusErrands}
            renderItem={({ item }) => <ServiceCard item={item} />}
            keyExtractor={item => item.id.toString()}
            contentContainerStyle={styles.horizontalScroll}
          />
        </View>

        {/* Featured Providers Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Featured Providers</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={topGigs}
            renderItem={({ item }) => <GigCard item={item} />}
            keyExtractor={item => item.id.toString()}
            contentContainerStyle={styles.horizontalScroll}
          />
        </View>

        {/* Start Your Business Section */}
        <StartYourBusinessCard />

        {/* Bottom Spacer */}
        <View style={styles.bottomSpacer} />
      </Animated.ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAF7',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 8,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profileImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
  },
  greeting: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1A2210',
  },
  location: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
    flexDirection: 'row',
    alignItems: 'center',
  },
  notificationButton: {
    width: 48,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchContainer: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    paddingHorizontal: 16,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 14,
    fontSize: 16,
    color: '#1A2210',
  },
  promoBanner: {
    marginHorizontal: 20,
    marginTop: 8,
    backgroundColor: '#9AB973',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  promoContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  promoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1A2210',
  },
  promoSubtitle: {
    fontSize: 14,
    color: 'rgba(26,34,16,0.8)',
    marginTop: 4,
  },
  promoButton: {
    backgroundColor: '#1A2210',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    marginTop: 12,
    alignSelf: 'flex-start',
  },
  promoButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  section: {
    marginTop: 32,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1A2210',
  },
  seeAllText: {
    fontSize: 14,
    color: '#9AB973',
    fontWeight: '600',
  },
  horizontalScroll: {
    paddingLeft: 20,
  },
  serviceCard: {
    width: 160,
    marginRight: 16,
    backgroundColor: 'white',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    overflow: 'hidden',
  },
  serviceImageContainer: {
    position: 'relative',
  },
  serviceImage: {
    width: 160,
    height: 120,
  },
  ratingBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.9)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  serviceInfo: {
    padding: 12,
  },
  serviceTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A2210',
    marginBottom: 4,
  },
  servicePrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#9AB973',
    marginBottom: 6,
  },
  deliveryInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  deliveryText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 4,
  },
  ratingText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#1A2210',
    marginLeft: 2,
  },
  gigCard: {
    width: 280,
    backgroundColor: 'white',
    borderRadius: 16,
    marginRight: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 6,
    overflow: 'hidden',
  },
  gigImageContainer: {
    position: 'relative',
  },
  gigImage: {
    width: '100%',
    height: 160,
  },
  deliveryTime: {
    position: 'absolute',
    bottom: 12,
    left: 12,
    backgroundColor: 'rgba(255,255,255,0.9)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  deliveryTimeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1A2210',
  },
  gigContent: {
    padding: 16,
  },
  gigTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A2210',
    marginBottom: 12,
    lineHeight: 20,
  },
  gigProviderRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  providerImage: {
    width: 32,
    height: 32,
    borderRadius: 16,
  },
  providerInfo: {
    flex: 1,
    marginLeft: 12,
  },
  providerName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A2210',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  reviewsText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 4,
  },
  startBusinessSection: {
    marginTop: 32,
    paddingHorizontal: 20,
  },
  startBusinessCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 6,
  },
  startBusinessContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  startBusinessTextContainer: {
    flex: 1,
    marginRight: 16,
  },
  startBusinessTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1A2210',
    marginBottom: 8,
  },
  startBusinessSubtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 20,
    lineHeight: 20,
  },
  getStartedButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#9AB973',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  getStartedText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
    marginRight: 8,
  },
  startBusinessIconContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  bottomSpacer: {
    height: 100,
  },
});

export default Home;