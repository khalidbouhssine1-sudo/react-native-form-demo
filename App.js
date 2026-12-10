import React, {useState} from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

const themes = {
  light: {
    background: '#F4F5FB',
    card: '#FFFFFF',
    text: '#191B2A',
    secondary: '#777B90',
    input: '#F7F8FC',
    border: '#E7E8F0',
    primary: '#6655E8',
    primaryLight: '#EEEBFF',
    placeholder: '#A4A6B5',
    muted: '#F0F0F7',
  },
  dark: {
    background: '#11121B',
    card: '#1C1E2B',
    text: '#F5F5FC',
    secondary: '#A0A3B8',
    input: '#252737',
    border: '#34364A',
    primary: '#9585FF',
    primaryLight: '#302A50',
    placeholder: '#85889D',
    muted: '#292B3B',
  },
};

export default function App() {
  const [isDark, setIsDark] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const theme = isDark ? themes.dark : themes.light;

  const styles = createStyles(theme);

  const handleSubmit = () => {
    if (!name.trim() || !email.trim() || !message.trim()) {
      Alert.alert('Missing information', 'Please complete all fields.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email.trim())) {
      Alert.alert('Invalid email', 'Please enter a valid email address.');
      return;
    }

    Alert.alert(
      'Success!',
      `Thank you, ${name.trim()}! Your message has been submitted successfully.`,
      [
        {
          text: 'OK',
          onPress: () => {
            setName('');
            setEmail('');
            setMessage('');
          },
        },
      ],
    );
  };

  const renderField = (
    label,
    placeholder,
    value,
    onChangeText,
    options = {},
  ) => (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={[
          styles.input,
          options.multiline && styles.textArea,
        ]}
        placeholder={placeholder}
        placeholderTextColor={theme.placeholder}
        value={value}
        onChangeText={onChangeText}
        multiline={options.multiline || false}
        numberOfLines={options.multiline ? 5 : 1}
        textAlignVertical={options.multiline ? 'top' : 'center'}
        keyboardType={options.keyboardType || 'default'}
        autoCapitalize={options.autoCapitalize || 'sentences'}
        autoCorrect={options.autoCorrect !== false}
      />
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={theme.background}
      />

      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>

          <View style={styles.topBar}>
            <View style={styles.brand}>
              <View style={styles.logo}>
                <Text style={styles.logoText}>F</Text>
              </View>
              <Text style={styles.brandName}>Formly</Text>
            </View>

            <Pressable
              onPress={() => setIsDark(!isDark)}
              style={styles.themeButton}>
              <Text style={styles.themeIcon}>
                {isDark ? '☀️' : '🌙'}
              </Text>
              <Text style={styles.themeText}>
                {isDark ? 'Light' : 'Dark'}
              </Text>
            </Pressable>
          </View>

          <View style={styles.header}>
            <View style={styles.eyebrow}>
              <Text style={styles.eyebrowText}>✦  CONTACT FORM</Text>
            </View>

            <Text style={styles.title}>
              Let's get in{' '}
              <Text style={styles.titleAccent}>touch.</Text>
            </Text>

            <Text style={styles.description}>
              We'd love to hear from you. Fill out the form below
              and we'll be happy to connect.
            </Text>
          </View>

          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>Your information</Text>
              <Text style={styles.required}>* Required fields</Text>
            </View>

            {renderField(
              'Full name *',
              'Enter your full name',
              name,
              setName,
            )}

            {renderField(
              'Email address *',
              'example@email.com',
              email,
              setEmail,
              {
                keyboardType: 'email-address',
                autoCapitalize: 'none',
                autoCorrect: false,
              },
            )}

            {renderField(
              'Your message *',
              'Tell us what is on your mind...',
              message,
              setMessage,
              {multiline: true},
            )}

            <Pressable
              onPress={handleSubmit}
              style={({pressed}) => [
                styles.submitButton,
                pressed && styles.buttonPressed,
              ]}>
              <Text style={styles.submitText}>Submit message</Text>
              <Text style={styles.submitArrow}>→</Text>
            </Pressable>

            <Text style={styles.footerNote}>
              ✦  Your information stays private.
            </Text>
          </View>

          <Text style={styles.bottomText}>
            Made with care · Formly Demo
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function createStyles(theme) {
  return StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: theme.background,
    },
    container: {
      flex: 1,
    },
    scrollContent: {
      paddingHorizontal: 22,
      paddingTop: 16,
      paddingBottom: 35,
      flexGrow: 1,
    },
    topBar: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 43,
    },
    brand: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
    },
    logo: {
      width: 38,
      height: 38,
      borderRadius: 12,
      backgroundColor: theme.primary,
      alignItems: 'center',
      justifyContent: 'center',
    },
    logoText: {
      color: '#FFFFFF',
      fontSize: 21,
      fontWeight: '800',
    },
    brandName: {
      color: theme.text,
      fontSize: 20,
      fontWeight: '800',
      letterSpacing: -0.5,
    },
    themeButton: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 7,
      paddingHorizontal: 13,
      paddingVertical: 10,
      borderRadius: 22,
      backgroundColor: theme.card,
      borderWidth: 1,
      borderColor: theme.border,
    },
    themeIcon: {
      fontSize: 15,
    },
    themeText: {
      color: theme.text,
      fontSize: 13,
      fontWeight: '600',
    },
    header: {
      marginBottom: 27,
    },
    eyebrow: {
      alignSelf: 'flex-start',
      backgroundColor: theme.primaryLight,
      paddingHorizontal: 12,
      paddingVertical: 7,
      borderRadius: 20,
      marginBottom: 17,
    },
    eyebrowText: {
      color: theme.primary,
      fontSize: 10,
      fontWeight: '800',
      letterSpacing: 1.2,
    },
    title: {
      color: theme.text,
      fontSize: 37,
      fontWeight: '800',
      letterSpacing: -1.5,
      lineHeight: 46,
    },
    titleAccent: {
      color: theme.primary,
    },
    description: {
      color: theme.secondary,
      fontSize: 14,
      lineHeight: 23,
      marginTop: 12,
      maxWidth: 310,
    },
    card: {
      backgroundColor: theme.card,
      borderRadius: 23,
      padding: 21,
      borderWidth: 1,
      borderColor: theme.border,
    },
    cardHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 23,
    },
    cardTitle: {
      color: theme.text,
      fontSize: 17,
      fontWeight: '800',
    },
    required: {
      color: theme.secondary,
      fontSize: 10,
    },
    field: {
      marginBottom: 19,
    },
    label: {
      color: theme.text,
      fontSize: 13,
      fontWeight: '700',
      marginBottom: 9,
    },
    input: {
      backgroundColor: theme.input,
      borderWidth: 1,
      borderColor: theme.border,
      borderRadius: 12,
      minHeight: 52,
      paddingHorizontal: 14,
      color: theme.text,
      fontSize: 14,
    },
    textArea: {
      minHeight: 125,
      paddingTop: 14,
    },
    submitButton: {
      backgroundColor: theme.primary,
      minHeight: 55,
      borderRadius: 13,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: 5,
      gap: 12,
    },
    buttonPressed: {
      opacity: 0.8,
      transform: [{scale: 0.99}],
    },
    submitText: {
      color: '#FFFFFF',
      fontSize: 15,
      fontWeight: '800',
    },
    submitArrow: {
      color: '#FFFFFF',
      fontSize: 21,
      fontWeight: '600',
    },
    footerNote: {
      textAlign: 'center',
      color: theme.secondary,
      fontSize: 11,
      marginTop: 17,
    },
    bottomText: {
      textAlign: 'center',
      color: theme.secondary,
      fontSize: 11,
      marginTop: 24,
    },
  });
}
