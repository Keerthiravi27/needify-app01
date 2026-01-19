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
  FlatList,
  RefreshControl,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const { width } = Dimensions.get('window');

const GigsScreen = () => {
  const [activeTab, setActiveTab] = useState('explore');
  const [searchQuery, setSearchQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const fabAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.spring(fabAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        delay: 300,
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

  const exploreGigs = [
    {
      id: 1,
      title: 'Calculus II Tutoring Session',
      price: 25,
      provider: 'Maria Rodriguez',
      rating: 4.9,
      reviews: 47,
      deliveryTime: '3 days',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAALgI76V9UP3Mv9aZiLEinCxfl18bZlSTQL437LDdO2KS6mTJUMLc4t1vAgnw0yEcFLciGmjz6-h9XZv5QE4ObQxuh2lQ-x3Xn49U-E7Sfu96OgMzu6UXL7vAn8A77CYKwhbIcTMo5Bkcc0PqQ0iMoiCNtaYoKvW6QElO5iwoWGplRR77pIyKj-FE36u3end7GhHuXaDMAfiRypOZOjCFqs6BoVr5iAR4CUCMcYq8qP1ue0LfmVdzHD7DDiMS7ByCBDTzFyzKKdeU',
      profileImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCKhJHIMRHGcN-pD7TACjpOooVoHFYD1xWzAz6uSps8Z-h6NgyNT5DmQoEWncE2q5f8R9UFZwjbZy9E6v0IIl4HBJPTelRNz3P0ZUeL08Xxs4jSx38-jhfymZ8Oj4GX_D_LpUQDLRVdVJVh268kHxPBEeMLdLj4uq-AdMy0RJadOPABQMSO_muD-bYofJLC7G_u7HrQlwIpyjG_yrvrWOSA3X-fsrRThAGf4375ZQ_dxQAlDc7MoHRzta1EyLQameIxGjuIeDsAJ5s',
      category: 'academic',
      description: 'Expert tutoring for Calculus II concepts including integration, series, and multivariable calculus.',
    },
    {
      id: 2,
      title: 'Logo Design for Startup',
      price: 150,
      provider: 'Johnathan Lee',
      rating: 5.0,
      reviews: 32,
      deliveryTime: '5 days',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBm5KYRFiOgfsUH1UnRpPDILr0VXH9QLOXkRGBr2gf7r_J6NpaipOOdiL8G59LvYeu83N8nyavCzodWHhZolF9UduaKquHZ_l08QPNCQxFv8RA6x4_ugreZwAkNF685yB_9CUU-Syo6wx6ZkJfVNNu-4M1ZopF-qAxa5S1Bf5u3YLKTXwtN84GNWyfwiuEJLjXfIqnRDW7-Hjg_eslVJUcqg9fPB1aSy0sxG9mLp-p6NGwr1ZfOrZITCcUkcoMPO6gvZbKjstJdU2U',
      profileImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBzTqowHnDZt5cT6k8SDEm402hD7XURgClri-GQwy9Flxek10yo-J0-sPEnOZFdmIiBRXYOzwlw3WZAPKw438b23QiYtXgXf0p6keEavMo1RnIE3lf6PBos7ZNT5RXNfMPH9hgbbgp6JpLWVLeFz4K78EOWU4w6yZnQV-y9Y9QUReL-YEQugmWGEb_mEZYO8jFV_k5Zc5GzLxqoe3qqHJkWASrMlRoaoTNTMa54F-c4z_KO2jRhXoRkds4fUOzo0Z9B-mX0BikMPtw',
      category: 'design',
      description: 'Professional logo design with multiple concepts and revisions for your startup.',
    },
    {
      id: 3,
      title: 'Essay Proofreading Service',
      price: 15,
      provider: 'Sarah Chen',
      rating: 4.8,
      reviews: 89,
      deliveryTime: '24 hours',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDoRXH5pMvDdlKHXX9-g8dbK3EcmlRCLqWxO0CxKGKAidyEzep955pEuufpxggo4uGIhOUVS2jymlVG_X8HA4s3nWRxVsx7smxG284dXdqKA0qnKrGh0RUt6Vggas0oLlWgjqelPxDQgSWQe25RosG-lV4eNdY0TAqhqkP-0aqIr7LUwyO-U0YtT-q16rJ2Yb9MbXQmaxBJAcb0LIbbUvUs-qPVGWGTXZqUxQ8Ic8Xgya0UAGWQPcTseQ4_DJDsdSierN7FAfVXLc8',
      profileImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCZc8jkdyx4cIEhOcsUPLs-5d_3r5YUJeKlvePvon33PwhGkqGKKs8SBbGDnpL_aaeilzxYlH9XKHF8FpJrG4C37sN1R4MUOXydGmarXxawL5_2yWf8hdjplJCIv78ngSXwp_Iumu5AhqL-yUuQYtRHz9lqk_uoG6icEHRRe-Jhsl7EyplFwhgNCkxpG42JDrxTD3DAb6VPvXQhjWbE3F-lBeJ1KHUz_KSEGJZ8F-nFnhdpqIlLMEyJdlBtMnJs98GUb-_fibdMAGA',
      category: 'academic',
      description: 'Professional proofreading and editing for essays, research papers, and academic writing.',
    },
    {
      id: 4,
      title: 'Mobile App UI/UX Design',
      price: 300,
      provider: 'Alex Thompson',
      rating: 4.9,
      reviews: 56,
      deliveryTime: '7 days',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDBhjkOT3xZHiQtbmqTHAKTAObqqCARh3vQlsKyFiH0145WXscZv1Fpm7i1YX9OfpmhcL8lxEog8yop5Hs4O-8SNXoWw3psYQmOgdYVqx6_LctoarRKxQiwlDKb-wJsiOLKw1xpYH8_U5q5ik5QVjqbkL-cOK87uQKUJrzC9gA6CLJjVNVEtVZjcd6_btvYSB3l63wHlYB6AuNRzB1wJfU_L1FovOZeYuJFR8ENff3TXIpOrcRlfUgziuXezhnj2Oid88xPI2dyjeA',
      profileImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB5i7mS3Ne2iYTXOct1nyWiZMU2JPTPMtltjTgOgrVEXhFixJoTN1duKAtZv9APQuZBKvJ1SusX4jJdOFunf6WDoUOjOqfy74dzqSTaKxpDoqrc8CnU3rrqDd-EmD0IucYUnQOlOVOm7esxD6gbOmHLBH9WhV-fDZQzJ5DtwERDJp-sTseYhv4PPWxudj9jXqhJsXc2er0EXR-wxv4I_yzAOeJDH5GPH_NPh3KBtEfltWKWlu-ntyOzIFlmmQi-gAG9LvMEya7d5aQ',
      category: 'design',
      description: 'Complete mobile app UI/UX design with wireframes, prototypes, and design system.',
    },
  ];

  const myGigs = [
    {
      id: 5,
      title: 'Resume Writing Service',
      price: 45,
      provider: 'You',
      rating: 4.9,
      reviews: 23,
      deliveryTime: '2 days',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCQMhRrjLKq-qQJHdZXGTX0dSmtlqiSEKHHlFG-24ICIMdNymC1gguinSrI3TRxGDSVOMa2dJXpVGqvBe54nQTGjpQkgOc5j1uksuY-yhy4UxrAAC4XUgLqYyFcQWRKoBBDRyqqe2ayVNbg-o3gfltEHUbTtOde-cqkKr9g2AN60Wl4ekO7w4sO9fYyfRMhSP_NOEjCnMQBAYWuO6s1-gtxMd-y5R-Desj75KKWFAo116ma05cnDZ6A-MhKeKyTY9jqcSH_cQZI2fI',
      profileImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBJSJteRQ5KaTLg7nBAgHJbUThrZWP2qtIqYIM64R-Itee7jxyD36YmUeQf3syy474ZqsMl72PuAY0XGPGRZLz6M8eOJC7qEI1PzciaPlOyJt0yuOqLE30qFnwEM1S9x0jBE1hVdZ2NMgSZNx2-BDp19793M9a4bgpzLzU7TS090XuIeUYMjkKJHXtFIdBcuvP7e9itlw85voy4b22n5Q4-cCmtMiYlqaEO8llN9JXjkKBQZjD6sSXL_NAEGkxQjaBbRlM5g_kJ3O0',
      category: 'professional',
      description: 'Professional resume writing and optimization for job applications.',
      status: 'active',
      orders: 12,
    },
    {
      id: 6,
      title: 'Python Programming Tutoring',
      price: 30,
      provider: 'You',
      rating: 5.0,
      reviews: 18,
      deliveryTime: '1 day',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCL7GJzg0c79yrZ9Dhjlyw4GPosBNxIqjf7gmJ7q5NVkykyMTMsRMI0x8NQjmryCoKWMJx7_BS872PpuSCzWQh9D2ARYCpKn0vD5jdd5Qc2PfzfqCh27pjadVcCM95F7OqbJ52hZdLBrz9MapJL6NurdXS2fuvbpDMuEM4d-rkoZ4gJ4_qSTGYwudmSC0rUCz3VzL73PkYnHH2QVwEWR_LZXMpe3zdWn1j9W0sFD2Ks6Vg1LyNXuIJdiAdsXn-WXdPCkrbZ8n6LTAs',
      profileImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBJSJteRQ5KaTLg7nBAgHJbUThrZWP2qtIqYIM64R-Itee7jxyD36YmUeQf3syy474ZqsMl72PuAY0XGPGRZLz6M8eOJC7qEI1PzciaPlOyJt0yuOqLE30qFnwEM1S9x0jBE1hVdZ2NMgSZNx2-BDp19793M9a4bgpzLzU7TS090XuIeUYMjkKJHXtFIdBcuvP7e9itlw85voy4b22n5Q4-cCmtMiYlqaEO8llN9JXjkKBQZjD6sSXL_NAEGkxQjaBbRlM5g_kJ3O0',
      category: 'academic',
      description: 'Beginner to advanced Python programming lessons and project guidance.',
      status: 'active',
      orders: 8,
    },
  ];

  const filterChips = [
    { id: 'sort', label: 'Sort', icon: 'tune' },
    { id: 'category', label: 'Category', icon: 'expand-more' },
    { id: 'price', label: 'Price Range', icon: 'expand-more' },
    { id: 'delivery', label: 'Delivery Time', icon: 'expand-more' },
  ];

  const TabButton = ({ label, isActive, onPress }) => {
    const scaleValue = useRef(new Animated.Value(1)).current;

    const handlePressIn = () => {
      Animated.spring(scaleValue, {
        toValue: 0.95,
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
      <TouchableOpacity
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onPress={onPress}
        style={styles.tabButton}
      >
        <Animated.View
          style={[
            styles.tabButtonInner,
            isActive && styles.tabButtonActive,
            { transform: [{ scale: scaleValue }] }
          ]}
        >
          <Text style={[
            styles.tabButtonText,
            isActive && styles.tabButtonTextActive
          ]}>
            {label}
          </Text>
        </Animated.View>
      </TouchableOpacity>
    );
  };

  const FilterChip = ({ chip }) => {
    const scaleValue = useRef(new Animated.Value(1)).current;

    const handlePressIn = () => {
      Animated.spring(scaleValue, {
        toValue: 0.95,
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
      <TouchableOpacity
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={styles.filterChip}
      >
        <Animated.View
          style={[
            styles.filterChipInner,
            { transform: [{ scale: scaleValue }] }
          ]}
        >
          <Icon 
            name={chip.icon} 
            size={18} 
            color="#151b0d" 
            style={styles.filterIcon}
          />
          <Text style={styles.filterChipText}>{chip.label}</Text>
        </Animated.View>
      </TouchableOpacity>
    );
  };

  const GigCard = ({ gig, isMyGig = false }) => {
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
      <TouchableOpacity
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={styles.gigCard}
      >
        <Animated.View
          style={[
            styles.gigCardInner,
            { transform: [{ scale: scaleValue }] }
          ]}
        >
          <View style={styles.gigHeader}>
            <View style={styles.gigInfo}>
              <Text style={styles.gigTitle}>{gig.title}</Text>
              <Text style={styles.gigPrice}>₹{gig.price}</Text>
            </View>
            <Image source={{ uri: gig.image }} style={styles.gigImage} />
          </View>

          <View style={styles.gigProvider}>
            <Image source={{ uri: gig.profileImage }} style={styles.providerImage} />
            <Text style={styles.providerName}>{gig.provider}</Text>
            <View style={styles.ratingContainer}>
              <Icon name="star" size={14} color="#FFC107" />
              <Text style={styles.ratingText}>{gig.rating}</Text>
            </View>
          </View>

          <View style={styles.deliveryInfo}>
            <Icon name="schedule" size={16} color="#666" />
            <Text style={styles.deliveryText}>Delivery in {gig.deliveryTime}</Text>
          </View>

          {isMyGig && (
            <View style={styles.gigStats}>
              <View style={styles.statItem}>
                <Text style={styles.statLabel}>Status</Text>
                <View style={[
                  styles.statusBadge,
                  gig.status === 'active' ? styles.statusActive : styles.statusInactive
                ]}>
                  <Text style={styles.statusText}>{gig.status}</Text>
                </View>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statLabel}>Orders</Text>
                <Text style={styles.statValue}>{gig.orders}</Text>
              </View>
            </View>
          )}
        </Animated.View>
      </TouchableOpacity>
    );
  };

  const currentGigs = activeTab === 'explore' ? exploreGigs : myGigs;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F9FAF7" />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <TouchableOpacity style={styles.menuButton}>
            <Icon name="menu" size={28} color="#151b0d" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Gigs</Text>
          <TouchableOpacity style={styles.notificationButton}>
            <Icon name="notifications" size={24} color="#151b0d" />
          </TouchableOpacity>
        </View>
      </View>

      <Animated.ScrollView
        style={[
          styles.content,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }]
          }
        ]}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={['#9AB973']}
            tintColor="#9AB973"
          />
        }
      >
        {/* Tab Buttons */}
        <View style={styles.tabContainer}>
          <View style={styles.tabBackground}>
            <TabButton
              label="Explore Gigs"
              isActive={activeTab === 'explore'}
              onPress={() => setActiveTab('explore')}
            />
            <TabButton
              label="My Gigs"
              isActive={activeTab === 'mygigs'}
              onPress={() => setActiveTab('mygigs')}
            />
          </View>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <View style={styles.searchBar}>
            <Icon name="search" size={20} color="#779a4c" style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search for tutoring, design, etc."
              placeholderTextColor="#779a4c"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
        </View>

        {/* Filter Chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filterContainer}
          contentContainerStyle={styles.filterContent}
        >
          {filterChips.map(chip => (
            <FilterChip key={chip.id} chip={chip} />
          ))}
        </ScrollView>

        {/* Gig Cards */}
        <View style={styles.gigsContainer}>
          {currentGigs.map(gig => (
            <GigCard
              key={gig.id}
              gig={gig}
              isMyGig={activeTab === 'mygigs'}
            />
          ))}
        </View>

        {/* Bottom Spacer */}
        <View style={styles.bottomSpacer} />
      </Animated.ScrollView>

      {/* Floating Action Button */}
      <Animated.View
        style={[
          styles.fab,
          {
            transform: [{ scale: fabAnim }]
          }
        ]}
      >
        <TouchableOpacity style={styles.fabButton}>
          <Icon name="add" size={28} color="#151b0d" />
        </TouchableOpacity>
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
  menuButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#151b0d',
  },
  notificationButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
  },
  tabContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  tabBackground: {
    flexDirection: 'row',
    backgroundColor: '#eef3e7',
    borderRadius: 12,
    padding: 4,
    height: 48,
  },
  tabButton: {
    flex: 1,
  },
  tabButtonInner: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
  },
  tabButtonActive: {
    backgroundColor: '#F9FAF7',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  tabButtonText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#779a4c',
  },
  tabButtonTextActive: {
    color: '#151b0d',
    fontWeight: '600',
  },
  searchContainer: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#eef3e7',
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 48,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#151b0d',
  },
  filterContainer: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  filterContent: {
    gap: 12,
  },
  filterChip: {
    marginRight: 8,
  },
  filterChipInner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#eef3e7',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 8,
    gap: 6,
  },
  filterIcon: {
    marginRight: 4,
  },
  filterChipText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#151b0d',
  },
  gigsContainer: {
    padding: 16,
    gap: 16,
  },
  gigCard: {
    backgroundColor: '#F9FAF7',
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 3,
  },
  gigCardInner: {
    padding: 16,
    gap: 12,
  },
  gigHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  gigInfo: {
    flex: 1,
    gap: 4,
  },
  gigTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#151b0d',
    lineHeight: 20,
  },
  gigPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#9AB973',
  },
  gigImage: {
    width: 96,
    height: 96,
    borderRadius: 12,
    marginLeft: 12,
  },
  gigProvider: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  providerImage: {
    width: 32,
    height: 32,
    borderRadius: 16,
  },
  providerName: {
    flex: 1,
    fontSize: 14,
    fontWeight: '500',
    color: '#779a4c',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#eef3e7',
    borderRadius: 20,
    paddingHorizontal: 8,
    paddingVertical: 4,
    gap: 4,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#151b0d',
  },
  deliveryInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#eef3e7',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    alignSelf: 'flex-start',
    gap: 6,
  },
  deliveryText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#151b0d',
  },
  gigStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#eef3e7',
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  statLabel: {
    fontSize: 12,
    color: '#779a4c',
  },
  statValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#151b0d',
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statusActive: {
    backgroundColor: '#E8F5E8',
  },
  statusInactive: {
    backgroundColor: '#FFE8E8',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#151b0d',
  },
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 24,
  },
  fabButton: {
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
  bottomSpacer: {
    height: 100,
  },
});

export default GigsScreen;