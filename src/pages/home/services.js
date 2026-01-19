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

const Services = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [cartItems, setCartItems] = useState({});

  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideUpAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideUpAnim, {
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

  const campusCafeServices = [
    {
      id: 1,
      title: 'Hostel Mess Special',
      price: '₹5.00',
      description: 'Daily special from hostel mess',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBCdLbSmpId-OHbD7IwOwctgL8M0ymjeN79R4HON3FYXc0FysBtd-2H6el84ISJdQ5U-0tUyMxn-h5xRsfMjYLBilhGEsWrs2lgNcjZepH_8TkLJHGpFT1a1jN8JwuaRDxO597KMcw0RK4Zq7GOUB4poNIXbMGCILoVc676vo8Nmfy3FWBYdSiGwPvqB9RIewtFJZNSTC2WRZWy7nYwsH-UBWKbmuMC-lp_yAHNrBf8NQd56Ip1-3XzPbag4PbZ5kEOaEgvPCT1pdw',
      preparationTime: '15-20 min',
      rating: 4.5,
      category: 'food',
    },
    {
      id: 2,
      title: 'Late-night Snacks',
      price: '₹7.50',
      description: 'Perfect for late study sessions',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBBvAXmD6NvHcZataz4FdaAUC7VlHRlTjU_Jb8Z6ede7VITX-eua4AglsrVK_kP51wSKROyu13HBQmD6XziyqYBsdM3eyGF3cz2NW8oXTKDDf5BvZLzBfn2sWvrVzv3fNehRCmp5qZCt9ApsXfCJPZCW95UqnB8ARUfpO0EzN92lMtsJRLZ3PwJyk5oShKY6IIZKdMuW3X55alo82vUKc2Muv5pmKjT2pA3ozT2OrYjRkwSLaUik9ORjSsCde9i71RfXN8GlDm9-TA',
      preparationTime: '10-15 min',
      rating: 4.7,
      category: 'food',
    },
    {
      id: 3,
      title: 'Healthy Bowl',
      price: '₹8.00',
      description: 'Fresh and nutritious meal',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCLTujIsu6mplwGZ7J4b6_canayTV4bgT8FE_FGU-YoNRfCoe-KjbO0tjeJ9_cJmJhePdl89tYzpwEurZnWPhJxhHzLm-iZQVx8yza0nJ65DJsJXFuwAJJWsBI8zeGInQNmvtTtMdRN0rlJaOq2IA69JRy0dIXs--ekc_5mYkj3A0Ls4G2CHulzF8qDpPKwTHBfTEipJlEvVjxS7syKzZCHcKHlRUHb0EgkxX2rHmownQw8ewP0PXDXqFLFlNwwERn4bZPc__CAOU8',
      preparationTime: '12-18 min',
      rating: 4.8,
      category: 'food',
    },
    {
      id: 4,
      title: 'Coffee & Pastry Combo',
      price: '₹6.50',
      description: 'Fresh coffee with delicious pastry',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDBhjkOT3xZHiQtbmqTHAKTAObqqCARh3vQlsKyFiH0145WXscZv1Fpm7i1YX9OfpmhcL8lxEog8yop5Hs4O-8SNXoWw3psYQmOgdYVqx6_LctoarRKxQiwlDKb-wJsiOLKw1xpYH8_U5q5ik5QVjqbkL-cOK87uQKUJrzC9gA6CLJjVNVEtVZjcd6_btvYSB3l63wHlYB6AuNRzB1wJfU_L1FovOZeYuJFR8ENff3TXIpOrcRlfUgziuXezhnj2Oid88xPI2dyjeA',
      preparationTime: '5-8 min',
      rating: 4.6,
      category: 'food',
    },
  ];

  const printServices = [
    {
      id: 5,
      title: 'B&W Printout',
      price: '₹0.10/page',
      description: 'Standard black and white printing',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAe8KxcMG6j6bBbwaw4-XH79DScBLOxLXfqIEMW1WydSoqA9SHLGKcI5JAnef4Byg5Vmpp3ox_zJVBPa8yqN9oQ_pdrv_KHqQ5-GEEn3mxd6kRtFsSC6uFiaR_dhW15TLSGFZ2mox59b8yBSPKQxEQW71vSiUewK9jSKZOgnkxFijxVoMDYJTEnwODb-x6_k0bQyIZ7k7pliqPs6S9TwrN7jURyxz_wyR6GMylNJ7sIEiEhzAV75tjJ63DBUWfQMkQjm9wqJX4rv4Q',
      deliveryTime: 'Instant',
      rating: 4.9,
      category: 'print',
    },
    {
      id: 6,
      title: 'Color Printout',
      price: '₹0.50/page',
      description: 'High-quality color printing',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCsQGL4VdymQxW2IMSYCiAu6ydbH8QDSZnrtCXG2gUOTMhm9A9GYpffN1Si5Qeu03G3ob_yHqNWu2j3hnGLC5USN-rmdQP7XlFz3n5sAYa6dqz0pMxuHowcyvbnLwQYez96JBAHlmX6bqhJPfj6gm81JDmpUFtXjFXGvlKUxTrDeCLzOmVbUJTiwMBIaKYvhEkJq2Yxuuk3sDLlTUUiV47Zyi09Xd1FYIECqBkc8RfdgFmsAFNa25LqOTBw_XtbQuNnV-kmY37rsZ4',
      deliveryTime: 'Instant',
      rating: 4.8,
      category: 'print',
    },
    {
      id: 7,
      title: 'Spiral Binding',
      price: '₹2.00',
      description: 'Professional spiral binding service',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC37oMS7w1pdUspYZ2snqluQpurtx7yT1s99TcJtOazOejOznw50H5gvXTNzwj7g_DdEpLEmb3r4x94nDJ3kVKGw2fxRlpsXjJdpbCAakRKVnexMcIFn1cvdqxlaus_nWilERrfJzy_4U8F7lWa00We5FQzwGTEAIo7K5HBdKno2YAJQ1kQJIxNqPrXKm_QuIj7W-T5aacRi7lXQiLFvpkGRlJ22pRtTexzAdBDvLRq6eWAojAgbpdZQXPHt78mWNgnQpJyhNM1dXQ',
      deliveryTime: '10-15 min',
      rating: 4.7,
      category: 'print',
    },
    {
      id: 8,
      title: 'Thesis Binding',
      price: '₹15.00',
      description: 'Professional thesis binding',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB5i7mS3Ne2iYTXOct1nyWiZMU2JPTPMtltjTgOgrVEXhFixJoTN1duKAtZv9APQuZBKvJ1SusX4jJdOFunf6WDoUOjOqfy74dzqSTaKxpDoqrc8CnU3rrqDd-EmD0IucYUnQOlOVOm7esxD6gbOmHLBH9WhV-fDZQzJ5DtwERDJp-sTseYhv4PPWxudj9jXqhJsXc2er0EXR-wxv4I_yzAOeJDH5GPH_NPh3KBtEfltWKWlu-ntyOzIFlmmQi-gAG9LvMEya7d5aQ',
      deliveryTime: '30-45 min',
      rating: 4.9,
      category: 'print',
    },
  ];

  const ServiceCard = ({ item, section }) => {
    const [quantity, setQuantity] = useState(cartItems[item.id] || 0);
    const addButtonScale = useRef(new Animated.Value(1)).current;
    const cardAnim = useRef(new Animated.Value(1)).current;

    // Sync with global cart state
    useEffect(() => {
      setQuantity(cartItems[item.id] || 0);
    }, [cartItems[item.id]]);

    const handleAddToCart = () => {
      // Button press animation
      Animated.sequence([
        Animated.timing(addButtonScale, {
          toValue: 0.8,
          duration: 100,
          useNativeDriver: true,
        }),
        Animated.timing(addButtonScale, {
          toValue: 1,
          duration: 100,
          useNativeDriver: true,
        }),
      ]).start();

      const newQuantity = (cartItems[item.id] || 0) + 1;
      setCartItems(prev => ({
        ...prev,
        [item.id]: newQuantity
      }));
    };

    const handleRemoveFromCart = () => {
      if (quantity > 0) {
        const newQuantity = quantity - 1;
        setCartItems(prev => ({
          ...prev,
          [item.id]: newQuantity
        }));
      }
    };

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
        <View style={styles.serviceImageContainer}>
          <Image source={{ uri: item.image }} style={styles.serviceImage} />
          <View style={styles.ratingBadge}>
            <Icon name="star" size={12} color="#FFC107" />
            <Text style={styles.ratingText}>{item.rating}</Text>
          </View>
          {section === 'food' && (
            <View style={styles.timeBadge}>
              <Icon name="schedule" size={10} color="#FFFFFF" />
              <Text style={styles.timeText}>{item.preparationTime}</Text>
            </View>
          )}
        </View>
        
        <View style={styles.serviceInfo}>
          <Text style={styles.serviceTitle} numberOfLines={1}>{item.title}</Text>
          <Text style={styles.serviceDescription} numberOfLines={2}>
            {item.description}
          </Text>
          <View style={styles.priceContainer}>
            <Text style={styles.servicePrice}>{item.price}</Text>
            {section === 'print' && (
              <Text style={styles.deliveryInfo}>
                <Icon name="access-time" size={12} color="#666" />
                {item.deliveryTime}
              </Text>
            )}
          </View>
          
          {quantity === 0 ? (
            <Animated.View style={{ transform: [{ scale: addButtonScale }] }}>
              <TouchableOpacity 
                style={styles.addButton}
                onPress={handleAddToCart}
                activeOpacity={0.7}
              >
                <Text style={styles.addButtonText}>ADD</Text>
              </TouchableOpacity>
            </Animated.View>
          ) : (
            <View style={styles.quantityContainer}>
              <TouchableOpacity 
                style={styles.quantityButton}
                onPress={handleRemoveFromCart}
              >
                <Icon name="remove" size={16} color="#9AB973" />
              </TouchableOpacity>
              <Text style={styles.quantityText}>{quantity}</Text>
              <TouchableOpacity 
                style={styles.quantityButton}
                onPress={handleAddToCart}
              >
                <Icon name="add" size={16} color="#9AB973" />
              </TouchableOpacity>
            </View>
          )}
        </View>
      </Animated.View>
    );
  };

  const ServiceSection = ({ title, subtitle, data, section }) => {
    const [expanded, setExpanded] = useState(false);
    const rotationAnim = useRef(new Animated.Value(0)).current;

    const toggleExpand = () => {
      Animated.timing(rotationAnim, {
        toValue: expanded ? 0 : 1,
        duration: 300,
        useNativeDriver: true,
      }).start();
      setExpanded(!expanded);
    };

    const rotate = rotationAnim.interpolate({
      inputRange: [0, 1],
      outputRange: ['0deg', '90deg'],
    });

    const displayData = expanded ? data : data.slice(0, 3);

    return (
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>{title}</Text>
            <Text style={styles.sectionSubtitle}>{subtitle}</Text>
          </View>
          <TouchableOpacity 
            style={styles.exploreMoreButton}
            onPress={toggleExpand}
          >
            <Text style={styles.exploreMoreText}>
              {expanded ? 'Show Less' : 'Explore More'}
            </Text>
            <Animated.View style={{ transform: [{ rotate }] }}>
              <Icon name="chevron-right" size={16} color="#9AB973" />
            </Animated.View>
          </TouchableOpacity>
        </View>

        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={displayData}
          renderItem={({ item }) => (
            <ServiceCard item={item} section={section} />
          )}
          keyExtractor={item => item.id.toString()}
          contentContainerStyle={styles.horizontalScroll}
        />
      </View>
    );
  };

  const StartYourShopSection = () => {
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
      <View style={styles.startShopSection}>
        <Text style={styles.startShopTitle}>Become a Vendor</Text>
        <Animated.View style={{ transform: [{ scale: scaleValue }] }}>
          <TouchableOpacity 
            style={styles.startShopCard}
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
            onPress={() => console.log('Start your shop pressed')}
            activeOpacity={0.9}
          >
            <View style={styles.startShopContent}>
              <View style={styles.startShopTextContainer}>
                <Text style={styles.startShopCardTitle}>Start Your Own Shop</Text>
                <Text style={styles.startShopCardSubtitle}>
                  Turn your passion into profit. Start selling on NEEDIFY today!
                </Text>
                <View style={styles.startShopFeatures}>
                  <View style={styles.featureItem}>
                    <Icon name="check-circle" size={16} color="#9AB973" />
                    <Text style={styles.featureText}>Zero setup fees</Text>
                  </View>
                  <View style={styles.featureItem}>
                    <Icon name="check-circle" size={16} color="#9AB973" />
                    <Text style={styles.featureText}>Reach campus customers</Text>
                  </View>
                  <View style={styles.featureItem}>
                    <Icon name="check-circle" size={16} color="#9AB973" />
                    <Text style={styles.featureText}>Flexible hours</Text>
                  </View>
                </View>
                <TouchableOpacity style={styles.getStartedButton}>
                  <Text style={styles.getStartedText}>Get Started</Text>
                  <Icon name="arrow-forward" size={16} color="#FFFFFF" />
                </TouchableOpacity>
              </View>
              <View style={styles.startShopIconContainer}>
                <Icon name="storefront" size={80} color="rgba(154, 185, 115, 0.2)" />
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
        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerTitle}>Services</Text>
        </View>
        <TouchableOpacity style={styles.searchButton}>
          <Icon name="search" size={24} color="#1A2210" />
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
          transform: [{ translateY: slideUpAnim }]
        }}
      >
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <View style={styles.searchBar}>
            <Icon name="search" size={20} color="#9AB973" style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search services, food, or print..."
              placeholderTextColor="#999"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
        </View>

        {/* Campus Cafe Section */}
        <ServiceSection
          title="Campus Cafe"
          subtitle="Student Union Building"
          data={campusCafeServices}
          section="food"
        />

        {/* Print Shop Section */}
        <ServiceSection
          title="Library Print Shop"
          subtitle="Ground Floor, Central Library"
          data={printServices}
          section="print"
        />

        {/* Start Your Shop Section */}
        <StartYourShopSection />

        {/* Bottom Spacer */}
        <View style={styles.bottomSpacer} />
      </Animated.ScrollView>

      {/* Cart FAB */}
      {Object.values(cartItems).some(qty => qty > 0) && (
        <TouchableOpacity style={styles.cartFab}>
          <View style={styles.cartBadge}>
            <Text style={styles.cartBadgeText}>
              {Object.values(cartItems).reduce((sum, qty) => sum + qty, 0)}
            </Text>
          </View>
          <Icon name="shopping-cart" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      )}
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
    backgroundColor: '#F9FAF7',
  },
  headerTitleContainer: {
    flex: 1,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1A2210',
  },
  searchButton: {
    width: 40,
    height: 40,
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
  section: {
    marginTop: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 12,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1A2210',
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  exploreMoreButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  exploreMoreText: {
    fontSize: 14,
    color: '#9AB973',
    fontWeight: '600',
    marginRight: 4,
  },
  horizontalScroll: {
    paddingLeft: 20,
  },
  serviceCard: {
    width: 160,
    marginRight: 16,
    backgroundColor: 'white',
    borderRadius: 16,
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
  timeBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.7)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  ratingText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#1A2210',
    marginLeft: 2,
  },
  timeText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#FFFFFF',
    marginLeft: 2,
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
  serviceDescription: {
    fontSize: 11,
    color: '#666',
    marginBottom: 8,
    lineHeight: 14,
  },
  priceContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  servicePrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#9AB973',
  },
  deliveryInfo: {
    fontSize: 10,
    color: '#666',
    flexDirection: 'row',
    alignItems: 'center',
  },
  addButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#9AB973',
    borderRadius: 8,
    paddingVertical: 6,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#9AB973',
    fontSize: 12,
    fontWeight: 'bold',
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#9AB973',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  quantityButton: {
    padding: 4,
  },
  quantityText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A2210',
    marginHorizontal: 8,
  },
  startShopSection: {
    marginTop: 32,
    paddingHorizontal: 20,
  },
  startShopTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1A2210',
    marginBottom: 16,
  },
  startShopCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 6,
  },
  startShopContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  startShopTextContainer: {
    flex: 1,
    marginRight: 16,
  },
  startShopCardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1A2210',
    marginBottom: 8,
  },
  startShopCardSubtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
    lineHeight: 20,
  },
  startShopFeatures: {
    marginBottom: 20,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  featureText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 8,
  },
  getStartedButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#9AB973',
    paddingHorizontal: 16,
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
  startShopIconContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  cartFab: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#9AB973',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  cartBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: '#FF4757',
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cartBadgeText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  bottomSpacer: {
    height: 100,
  },
});

export default Services;