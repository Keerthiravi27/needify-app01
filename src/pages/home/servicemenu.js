import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Image,
  TouchableOpacity,
  SafeAreaView,
  Dimensions,
  StatusBar,
  Animated,
  FlatList,
  TextInput,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const { width, height } = Dimensions.get('window');

const MenuScreen = () => {
  const [activeCategory, setActiveCategory] = useState('hot-drinks');
  const [cartItems, setCartItems] = useState({});
  const [searchQuery, setSearchQuery] = useState('');
  
  const scrollViewRef = useRef(null);
  const categoryPositions = useRef({});
  const sectionRefs = useRef({});

  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const cartAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, []);

  useEffect(() => {
    // Animate cart when items change
    if (Object.keys(cartItems).length > 0) {
      Animated.spring(cartAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.spring(cartAnim, {
        toValue: 0,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }).start();
    }
  }, [cartItems]);

  const categories = [
    { id: 'hot-drinks', name: 'Hot Drinks', icon: 'local-cafe' },
    { id: 'cold-drinks', name: 'Cold Drinks', icon: 'ac-unit' },
    { id: 'snacks', name: 'Snacks', icon: 'bakery-dining' },
    { id: 'sandwiches', name: 'Sandwiches', icon: 'lunch-dining' },
    { id: 'printing', name: 'Printing', icon: 'print' },
    { id: 'breakfast', name: 'Breakfast', icon: 'breakfast-dining' },
    { id: 'desserts', name: 'Desserts', icon: 'cake' },
  ];

  const menuItems = {
    'hot-drinks': [
      {
        id: 1,
        name: 'Caramel Macchiato',
        price: 4.50,
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCC56oCJbnDfAx2nDv_IuTS6ZPMtRxpiVGAZeeNm9xWE0gM0X_TgsKQgEDCsjsUOeIhZAEqv-WJd12XlCoRPV4sJAjL35mC4KscWLVkE0bZBgr3qv3BGr98CWRU_8EIs47PRCHXa3ukZkPnRHWvn5tr2BA0KT86qRll7sUm0zgon6i2K4PCLxjd4q6mnkCdW1b8YW3Z_xVMvfwB6P5F-KbaHfBSio_ONkMjVagghTYus9ZpICRQp6kDzEA1mmgCxRFvV97RA5RO9_A',
        description: 'Rich espresso with caramel and steamed milk',
        preparationTime: '3-5 min',
        rating: 4.8,
      },
      {
        id: 2,
        name: 'Classic Cappuccino',
        price: 3.75,
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAD4B1f6KMQuw5chqmiaF1_9B821pB3Om5sfbdihqCS-d-Zi2kH1fXFJc6j8GCIRxLctUHQrq1ORAmOuRJLy35q6TVLA4y3n2GvvWjx9OMWv2wiFPTuzvNDLYS3bvTz0GZsHItI3PUEnSMQTCPLz9b09BP_TEp1oSO6CUajRo4ZtJtIoAhTKN3lMbfQkVE52xHccmp3k3lM6pkBYWvWFdhlUZkol2GmV2xtuZuAbRRKXHEZSycd5BMinHDs8vEM1PXyGlliKzn0vHY',
        description: 'Perfect balance of espresso, steamed milk and foam',
        preparationTime: '2-4 min',
        rating: 4.6,
      },
      {
        id: 3,
        name: 'Hot Chocolate',
        price: 3.25,
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDBhjkOT3xZHiQtbmqTHAKTAObqqCARh3vQlsKyFiH0145WXscZv1Fpm7i1YX9OfpmhcL8lxEog8yop5Hs4O-8SNXoWw3psYQmOgdYVqx6_LctoarRKxQiwlDKb-wJsiOLKw1xpYH8_U5q5ik5QVjqbkL-cOK87uQKUJrzC9gA6CLJjVNVEtVZjcd6_btvYSB3l63wHlYB6AuNRzB1wJfU_L1FovOZeYuJFR8ENff3TXIpOrcRlfUgziuXezhnj2Oid88xPI2dyjeA',
        description: 'Rich and creamy chocolate delight',
        preparationTime: '3-5 min',
        rating: 4.7,
      },
    ],
    'cold-drinks': [
      {
        id: 4,
        name: 'Iced Latte',
        price: 4.00,
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCDQBpJijjTMytI_MYGHLcvlM69MgzU7kGXbdBqBQvd8P-5aJkPYlYNUQTu1YT5w6jlxJXrgNfPQpKg-fyEQLd4q5YnYddlVt_VKYtge_TpbP54iQRNfKYCFKIPP52u5E2KcEpfGKmQKAWaI3nco8tXgdOvxc1Vg95_ust-3CZz7asNtiQK1ym_uSQxP1eZGYvFGvAZS7RlsBJHZ0TKPKttxsx1ViLNLmJc4nLQ1mC6kYUAB6lNglMjkZG5QeZtzMPHcYba0rM1E14',
        description: 'Chilled espresso with milk and ice',
        preparationTime: '2-4 min',
        rating: 4.5,
      },
      {
        id: 5,
        name: 'Iced Tea',
        price: 2.50,
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB5i7mS3Ne2iYTXOct1nyWiZMU2JPTPMtltjTgOgrVEXhFixJoTN1duKAtZv9APQuZBKvJ1SusX4jJdOFunf6WDoUOjOqfy74dzqSTaKxpDoqrc8CnU3rrqDd-EmD0IucYUnQOlOVOm7esxD6gbOmHLBH9WhV-fDZQzJ5DtwERDJp-sTseYhv4PPWxudj9jXqhJsXc2er0EXR-wxv4I_yzAOeJDH5GPH_NPh3KBtEfltWKWlu-ntyOzIFlmmQi-gAG9LvMEya7d5aQ',
        description: 'Refreshing brewed tea served chilled',
        preparationTime: '1-2 min',
        rating: 4.3,
      },
    ],
    'snacks': [
      {
        id: 6,
        name: 'Avocado Toast',
        price: 6.20,
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC2zYlZoWOf91xwsmqLj8ZA2GbylU9zK_JjFsbwSKD4KqWBBhBcJUfoN0jTYl77pHDEolPRWK4-lwt1Zcqf-hOZchE6DouTE-ov3_mdAOTLYfqGDX0kYn8oTplTab-KGBDrgIsltbb2OcH2loR_hDafPC5Vfubnw0CxqSz011PUNMzXfGwCeYsuteN7MFPHZUwpSZLWs8fD5mOqHGWDgU-Sdg-twtseTvORrPNpksmlEu6dWbiPx_dMKhhaAZ8fvHlBB6DBRUuz34w',
        description: 'Smashed avocado on artisan bread',
        preparationTime: '5-7 min',
        rating: 4.6,
      },
      {
        id: 7,
        name: 'Croissant',
        price: 2.80,
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCL7GJzg0c79yrZ9Dhjlyw4GPosBNxIqjf7gmJ7q5NVkykyMTMsRMI0x8NQjmryCoKWMJx7_BS872PpuSCzWQh9D2ARYCpKn0vD5jdd5Qc2PfzfqCh27pjadVcCM95F7OqbJ52hZdLBrz9MapJL6NurdXS2fuvbpDMuEM4d-rkoZ4gJ4_qSTGYwudmSC0rUCz3VzL73PkYnHH2QVwEWR_LZXMpe3zdWn1j9W0sFD2Ks6Vg1LyNXuIJdiAdsXn-WXdPCkrbZ8n6LTAs',
        description: 'Buttery, flaky French pastry',
        preparationTime: '1 min',
        rating: 4.4,
      },
    ],
    'sandwiches': [
      {
        id: 8,
        name: 'Turkey Club',
        price: 7.50,
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC248kbM0JUydoNgxsaVmaHeNNBRUHymjbwFKRcOMMr5pbIH7qe_wDM-0wESLNFGMULscVwknUqdhfI_9c09gjYnKs7qj4AYsq6_qpWWm2qv0PmKs-bQiyc_fCeBhcAvaiceFApBX2xTWPoihPLMnKl7hkGicWZh-8PZzVIHt_UfMX7GvknmcWIiBpmNaU3I8kGRdfipMaoY-YMRBbFsRhDXyDWDcyZXHHXbIFX3IY9T3AqY65avnR9_bb_CSYXGea0Ye4Bi0An-ww',
        description: 'Triple-decker with turkey, bacon, and veggies',
        preparationTime: '8-10 min',
        rating: 4.7,
      },
    ],
    'printing': [
      {
        id: 9,
        name: 'B&W Print',
        price: 0.10,
        unit: '/page',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAe8KxcMG6j6bBbwaw4-XH79DScBLOxLXfqIEMW1WydSoqA9SHLGKcI5JAnef4Byg5Vmpp3ox_zJVBPa8yqN9oQ_pdrv_KHqQ5-GEEn3mxd6kRtFsSC6uFiaR_dhW15TLSGFZ2mox59b8yBSPKQxEQW71vSiUewK9jSKZOgnkxFijxVoMDYJTEnwODb-x6_k0bQyIZ7k7pliqPs6S9TwrN7jURyxz_wyR6GMylNJ7sIEiEhzAV75tjJ63DBUWfQMkQjm9wqJX4rv4Q',
        description: 'Standard black and white printing',
        preparationTime: 'Instant',
        rating: 4.9,
      },
      {
        id: 10,
        name: 'Color Print',
        price: 0.50,
        unit: '/page',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCsQGL4VdymQxW2IMSYCiAu6ydbH8QDSZnrtCXG2gUOTMhm9A9GYpffN1Si5Qeu03G3ob_yHqNWu2j3hnGLC5USN-rmdQP7XlFz3n5sAYa6dqz0pMxuHowcyvbnLwQYez96JBAHlmX6bqhJPfj6gm81JDmpUFtXjFXGvlKUxTrDeCLzOmVbUJTiwMBIaKYvhEkJq2Yxuuk3sDLlTUUiV47Zyi09Xd1FYIECqBkc8RfdgFmsAFNa25LqOTBw_XtbQuNnV-kmY37rsZ4',
        description: 'High-quality color printing',
        preparationTime: 'Instant',
        rating: 4.8,
      },
    ],
  };

  const addToCart = (item) => {
    setCartItems(prev => {
      const newQuantity = (prev[item.id] || 0) + 1;
      return {
        ...prev,
        [item.id]: newQuantity
      };
    });
  };

  const removeFromCart = (itemId) => {
    setCartItems(prev => {
      const newQuantity = (prev[itemId] || 0) - 1;
      if (newQuantity <= 0) {
        const newCart = { ...prev };
        delete newCart[itemId];
        return newCart;
      }
      return {
        ...prev,
        [itemId]: newQuantity
      };
    });
  };

  const getCartTotal = () => {
    return Object.entries(cartItems).reduce((total, [itemId, quantity]) => {
      const item = Object.values(menuItems)
        .flat()
        .find(menuItem => menuItem.id === parseInt(itemId));
      return total + (item?.price || 0) * quantity;
    }, 0);
  };

  const getTotalItems = () => {
    return Object.values(cartItems).reduce((sum, quantity) => sum + quantity, 0);
  };

  const scrollToCategory = (categoryId) => {
    setActiveCategory(categoryId);
    if (sectionRefs.current[categoryId]) {
      sectionRefs.current[categoryId].measureLayout(
        scrollViewRef.current.getInnerViewNode(),
        (x, y) => {
          scrollViewRef.current.scrollTo({ y: y - 100, animated: true });
        }
      );
    }
  };

  const CategoryItem = ({ category, index }) => {
    const isActive = activeCategory === category.id;
    const scaleValue = useRef(new Animated.Value(1)).current;

    const handlePress = () => {
      Animated.sequence([
        Animated.timing(scaleValue, {
          toValue: 0.95,
          duration: 100,
          useNativeDriver: true,
        }),
        Animated.timing(scaleValue, {
          toValue: 1,
          duration: 100,
          useNativeDriver: true,
        }),
      ]).start();
      scrollToCategory(category.id);
    };

    return (
      <TouchableOpacity onPress={handlePress}>
        <Animated.View
          style={[
            styles.categoryItem,
            isActive && styles.categoryItemActive,
            { transform: [{ scale: scaleValue }] }
          ]}
        >
          <Icon 
            name={category.icon} 
            size={20} 
            color={isActive ? '#FFFFFF' : '#9AB973'} 
          />
          <Text style={[
            styles.categoryText,
            isActive && styles.categoryTextActive
          ]}>
            {category.name}
          </Text>
        </Animated.View>
      </TouchableOpacity>
    );
  };

  const MenuItemCard = ({ item }) => {
    const quantity = cartItems[item.id] || 0;
    const scaleValue = useRef(new Animated.Value(1)).current;

    const handleAddPress = () => {
      Animated.sequence([
        Animated.timing(scaleValue, {
          toValue: 0.9,
          duration: 100,
          useNativeDriver: true,
        }),
        Animated.timing(scaleValue, {
          toValue: 1,
          duration: 100,
          useNativeDriver: true,
        }),
      ]).start();
      addToCart(item);
    };

    const handleRemovePress = () => {
      removeFromCart(item.id);
    };

    return (
      <View style={styles.menuItemCard}>
        <View style={styles.menuItemImageContainer}>
          <Image source={{ uri: item.image }} style={styles.menuItemImage} />
          <View style={styles.ratingBadge}>
            <Icon name="star" size={12} color="#FFC107" />
            <Text style={styles.ratingText}>{item.rating}</Text>
          </View>
        </View>
        
        <View style={styles.menuItemInfo}>
          <Text style={styles.menuItemName}>{item.name}</Text>
          <Text style={styles.menuItemDescription} numberOfLines={2}>
            {item.description}
          </Text>
          <View style={styles.menuItemFooter}>
            <View>
              <Text style={styles.menuItemPrice}>
                ${item.price}
                {item.unit && <Text style={styles.unitText}>{item.unit}</Text>}
              </Text>
              <Text style={styles.preparationTime}>
                <Icon name="schedule" size={12} color="#666" />
                {item.preparationTime}
              </Text>
            </View>
            
            {quantity === 0 ? (
              <Animated.View style={{ transform: [{ scale: scaleValue }] }}>
                <TouchableOpacity 
                  style={styles.addButton}
                  onPress={handleAddPress}
                >
                  <Icon name="add" size={20} color="#FFFFFF" />
                </TouchableOpacity>
              </Animated.View>
            ) : (
              <View style={styles.quantityContainer}>
                <TouchableOpacity 
                  style={styles.quantityButton}
                  onPress={handleRemovePress}
                >
                  <Icon name="remove" size={16} color="#9AB973" />
                </TouchableOpacity>
                <Text style={styles.quantityText}>{quantity}</Text>
                <TouchableOpacity 
                  style={styles.quantityButton}
                  onPress={handleAddPress}
                >
                  <Icon name="add" size={16} color="#9AB973" />
                </TouchableOpacity>
              </View>
            )}
          </View>
        </View>
      </View>
    );
  };

  const MenuSection = ({ category }) => {
    const items = menuItems[category.id] || [];

    return (
      <View 
        ref={ref => sectionRefs.current[category.id] = ref}
        style={styles.menuSection}
      >
        <Text style={styles.sectionTitle}>{category.name}</Text>
        <View style={styles.menuItemsGrid}>
          {items.map(item => (
            <MenuItemCard key={item.id} item={item} />
          ))}
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F9FAF7" />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <TouchableOpacity style={styles.backButton}>
            <Icon name="arrow-back" size={24} color="#1A2210" />
          </TouchableOpacity>
          <View style={styles.headerTitleContainer}>
            <Text style={styles.headerTitle}>Campus Cafe</Text>
            <Text style={styles.headerSubtitle}>Student Union Building</Text>
          </View>
          <TouchableOpacity style={styles.searchButton}>
            <Icon name="search" size={24} color="#1A2210" />
          </TouchableOpacity>
        </View>
      </View>

      <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
        {/* Categories Sidebar */}
        <View style={styles.categoriesSidebar}>
          <ScrollView 
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.categoriesContainer}
          >
            {categories.map((category, index) => (
              <CategoryItem 
                key={category.id} 
                category={category} 
                index={index}
              />
            ))}
          </ScrollView>
        </View>

        {/* Menu Content */}
        <View style={styles.menuContent}>
          <ScrollView 
            ref={scrollViewRef}
            showsVerticalScrollIndicator={false}
            style={styles.menuScrollView}
          >
            {categories.map(category => (
              <MenuSection key={category.id} category={category} />
            ))}
            <View style={styles.bottomSpacer} />
          </ScrollView>
        </View>
      </Animated.View>

      {/* Cart Footer */}
      <Animated.View 
        style={[
          styles.cartFooter,
          {
            transform: [{
              translateY: cartAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [100, 0]
              })
            }]
          }
        ]}
      >
        <View style={styles.cartContent}>
          <View style={styles.cartInfo}>
            <Text style={styles.cartItemsText}>
              {getTotalItems()} {getTotalItems() === 1 ? 'item' : 'items'}
            </Text>
            <View style={styles.cartDivider} />
            <Text style={styles.cartTotalText}>
              ${getCartTotal().toFixed(2)}
            </Text>
          </View>
          <TouchableOpacity style={styles.viewCartButton}>
            <Text style={styles.viewCartText}>View Cart</Text>
            <Icon name="shopping-bag" size={20} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      </Animated.View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAF7',
  },
  header: {
    backgroundColor: '#F9FAF7',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 12,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  headerTitleContainer: {
    flex: 1,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1A2210',
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  searchButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    flexDirection: 'row',
  },
  categoriesSidebar: {
    width: 90,
    backgroundColor: 'white',
    borderRightWidth: 1,
    borderRightColor: '#E5E5E5',
  },
  categoriesContainer: {
    paddingVertical: 8,
  },
  categoryItem: {
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 8,
    marginHorizontal: 8,
    marginVertical: 4,
    borderRadius: 12,
    backgroundColor: 'transparent',
  },
  categoryItemActive: {
    backgroundColor: '#9AB973',
  },
  categoryText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#9AB973',
    marginTop: 4,
    textAlign: 'center',
    lineHeight: 12,
  },
  categoryTextActive: {
    color: '#FFFFFF',
  },
  menuContent: {
    flex: 1,
  },
  menuScrollView: {
    flex: 1,
  },
  menuSection: {
    padding: 16,
    paddingTop: 24,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1A2210',
    marginBottom: 16,
  },
  menuItemsGrid: {
    gap: 16,
  },
  menuItemCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    flexDirection: 'row',
  },
  menuItemImageContainer: {
    position: 'relative',
    marginRight: 12,
  },
  menuItemImage: {
    width: 80,
    height: 80,
    borderRadius: 12,
  },
  ratingBadge: {
    position: 'absolute',
    top: 4,
    left: 4,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.9)',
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
  menuItemInfo: {
    flex: 1,
    justifyContent: 'space-between',
  },
  menuItemName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A2210',
    marginBottom: 4,
  },
  menuItemDescription: {
    fontSize: 12,
    color: '#666',
    lineHeight: 16,
    marginBottom: 8,
  },
  menuItemFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  menuItemPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#9AB973',
  },
  unitText: {
    fontSize: 12,
    color: '#666',
  },
  preparationTime: {
    fontSize: 11,
    color: '#666',
    marginTop: 2,
    flexDirection: 'row',
    alignItems: 'center',
  },
  addButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#9AB973',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F7E6',
    borderRadius: 20,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  quantityButton: {
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantityText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A2210',
    marginHorizontal: 8,
  },
  cartFooter: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'transparent',
    padding: 16,
  },
  cartContent: {
    backgroundColor: '#9AB973',
    borderRadius: 16,
    paddingHorizontal: 20,
    paddingVertical: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  cartInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cartItemsText: {
    fontSize: 14,
    fontWeight: '600',
    color: 'white',
  },
  cartDivider: {
    width: 1,
    height: 16,
    backgroundColor: 'rgba(255,255,255,0.5)',
    marginHorizontal: 12,
  },
  cartTotalText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'white',
  },
  viewCartButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  viewCartText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: 'white',
    marginRight: 8,
  },
  bottomSpacer: {
    height: 100,
  },
});

export default MenuScreen;