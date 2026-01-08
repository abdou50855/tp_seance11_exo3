import React, { useState, useRef } from "react";
import { View, Button, Image, StyleSheet } from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";

export default function App() {
  const [permission, requestPermission] = useCameraPermissions();
  const [photoUri, setPhotoUri] = useState(null);
  const cameraRef = useRef(null);

  const takePicture = async () => {
    if (cameraRef.current) {
      const photo = await cameraRef.current.takePictureAsync();
      setPhotoUri(photo.uri);
    }
  };

  if (!permission) {
    return <View />;
  }

  return (
    <View style={styles.container}>
      {!permission.granted ? (
        <Button title="Demander permission caméra" onPress={requestPermission} />
      ) : (
        <>
          <CameraView
            style={styles.camera}
            ref={cameraRef}
            facing="back"
          >
            <View style={styles.buttonContainer}>
              <Button title="📸 Prendre une photo" onPress={takePicture} />
            </View>
          </CameraView>
          {photoUri && (
            <Image source={{ uri: photoUri }} style={styles.preview} />
          )}
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  camera: {
    flex: 1,
    width: "100%",
    marginTop: 20,
  },
  buttonContainer: {
    flex: 1,
    justifyContent: "flex-end",
    marginBottom: 20,
  },
  preview: {
    width: 200,
    height: 200,
    marginTop: 20,
  },
});