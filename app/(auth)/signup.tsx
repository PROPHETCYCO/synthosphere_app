import {
  View,
  Text,
  TextInput,
  Button,
  ScrollView,
  Alert,
  StyleSheet,
  Image,
  TouchableOpacity,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import * as FileSystem from 'expo-file-system/legacy';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { useRouter } from 'expo-router';

const MAX_IMAGE_SIZE = 1 * 1024 * 1024; // 1 MB
const API_URL =
  'https://backend-test-1-jn83.onrender.com/api/users/register';

export default function SignupScreen() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    aadharNo: '',
    panNo: '',
    password: '',
    parentId: '',
  });

  const [aadharFront, setAadharFront] =
    useState<ImagePicker.ImagePickerAsset | null>(null);
  const [aadharBack, setAadharBack] =
    useState<ImagePicker.ImagePickerAsset | null>(null);
  const [panPhoto, setPanPhoto] =
    useState<ImagePicker.ImagePickerAsset | null>(null);

  /* 📸 Permission */
  useEffect(() => {
    ImagePicker.requestMediaLibraryPermissionsAsync();
  }, []);

  /* 🖼 Image picker with 1 MB validation */
  const pickImage = async (
    setter: (asset: ImagePicker.ImagePickerAsset) => void
  ) => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.7,
    });

    if (result.canceled) return;

    const asset = result.assets[0];
    const info = await FileSystem.getInfoAsync(asset.uri);

    if (!info.exists) {
      Alert.alert('Error', 'Unable to read image');
      return;
    }

    if (info.size && info.size > MAX_IMAGE_SIZE) {
      Alert.alert('Error', 'Image must be smaller than 1 MB');
      return;
    }

    setter(asset);
  };

  const normalizeUri = (uri: string) =>
    uri.startsWith('file://') ? uri : `file://${uri}`;

  /* 🚀 Submit */
  const handleSubmit = async () => {
    try {
      const {
        name,
        phone,
        email,
        address,
        aadharNo,
        panNo,
        password,
        parentId,
      } = form;

      if (
        !name ||
        !phone ||
        !email ||
        !address ||
        !aadharNo ||
        !panNo ||
        !password ||
        !parentId
      ) {
        Alert.alert('Error', 'All fields are required');
        return;
      }

      if (!aadharFront || !aadharBack || !panPhoto) {
        Alert.alert('Error', 'All images are required');
        return;
      }

      setLoading(true);

      const formData = new FormData();

      formData.append('name', name);
      formData.append('phone', phone);
      formData.append('email', email);
      formData.append('address', address);
      formData.append('aadharNo', aadharNo);
      formData.append('panNo', panNo);
      formData.append('password', password);
      formData.append('parentId', parentId);

      formData.append('aadharFront', {
        uri: normalizeUri(aadharFront.uri),
        name: 'aadhar-front.jpg',
        type: 'image/jpeg',
      } as any);

      formData.append('aadharBack', {
        uri: normalizeUri(aadharBack.uri),
        name: 'aadhar-back.jpg',
        type: 'image/jpeg',
      } as any);

      formData.append('panPhoto', {
        uri: normalizeUri(panPhoto.uri),
        name: 'pan.jpg',
        type: 'image/jpeg',
      } as any);

      await axios.post(API_URL, formData, {
        headers: {
          Accept: 'application/json',
          'Content-Type': 'multipart/form-data',
        },
        timeout: 120000,
        maxBodyLength: Infinity,
        maxContentLength: Infinity,
      });

      Alert.alert('Success', 'Registration successful', [
        { text: 'Login', onPress: () => router.replace('/(auth)/login') },
      ]);
    } catch (error: any) {
      console.log('REGISTER ERROR', error);

      Alert.alert(
        'Registration Failed',
        error?.response?.data?.message ||
        error?.message ||
        'Network error'
      );
    } finally {
      setLoading(false);
    }
  };

  /* 🧩 Image Preview */
  const ImageBlock = ({
    label,
    image,
    onPick,
  }: {
    label: string;
    image: ImagePicker.ImagePickerAsset | null;
    onPick: () => void;
  }) => (
    <View style={styles.imageBlock}>
      <Text style={styles.imageLabel}>{label}</Text>
      {image ? (
        <TouchableOpacity onPress={onPick}>
          <Image source={{ uri: image.uri }} style={styles.preview} />
          <Text style={styles.changeText}>Tap to change</Text>
        </TouchableOpacity>
      ) : (
        <Button title={`Select ${label}`} onPress={onPick} />
      )}
    </View>
  );

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Create Account</Text>

      {[
        ['Full Name', 'name'],
        ['Phone', 'phone'],
        ['Email', 'email'],
        ['Address', 'address'],
        ['Aadhar Number', 'aadharNo'],
        ['PAN Number', 'panNo'],
        ['Password', 'password'],
        ['Referral ID', 'parentId'],
      ].map(([label, key]) => (
        <TextInput
          key={key}
          placeholder={label}
          secureTextEntry={key === 'password'}
          style={styles.input}
          value={(form as any)[key]}
          onChangeText={(t) => setForm({ ...form, [key]: t })}
        />
      ))}

      <ImageBlock
        label="Aadhar Front"
        image={aadharFront}
        onPick={() => pickImage(setAadharFront)}
      />

      <ImageBlock
        label="Aadhar Back"
        image={aadharBack}
        onPick={() => pickImage(setAadharBack)}
      />

      <ImageBlock
        label="PAN Photo"
        image={panPhoto}
        onPick={() => pickImage(setPanPhoto)}
      />

      <View style={{ height: 20 }} />

      <Button
        title={loading ? 'Registering...' : 'Register'}
        onPress={handleSubmit}
        disabled={loading}
      />
    </ScrollView>
  );
}

/* 🎨 Styles */
const styles = StyleSheet.create({
  container: {
    padding: 24,
  },
  title: {
    fontSize: 22,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    padding: 12,
    marginBottom: 12,
  },
  imageBlock: {
    marginTop: 12,
  },
  imageLabel: {
    fontSize: 14,
    marginBottom: 6,
  },
  preview: {
    width: '100%',
    height: 180,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  changeText: {
    textAlign: 'center',
    marginTop: 6,
    color: '#1976d2',
  },
});