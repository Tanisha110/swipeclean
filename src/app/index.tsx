import * as MediaLibrary from "expo-media-library";
import { useEffect, useState } from "react";
import {
  Button,
  Dimensions,
  FlatList,
  Image,
  StyleSheet,
  Text,
  View,
} from "react-native";

const SIZE = Dimensions.get("window").width / 3;

export default function Index() {
  const [permission, requestPermission] = MediaLibrary.usePermissions();
  const [photos, setPhotos] = useState<MediaLibrary.Asset[]>([]);

  useEffect(() => {
    if (permission?.granted) loadPhotos();
  }, [permission]);

  async function loadPhotos() {
    const result = await MediaLibrary.getAssetsAsync({
      mediaType: "photo",
      first: 60,
      sortBy: [[MediaLibrary.SortBy.creationTime, false]],
    });
    setPhotos(result.assets);
  }

  if (!permission) return <View />;

  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Text style={styles.text}>
          SwipeClean needs access to your photos.
        </Text>
        <Button title="Allow access" onPress={requestPermission} />
      </View>
    );
  }

  return (
    <FlatList
      data={photos}
      numColumns={3}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <Image source={{ uri: item.uri }} style={styles.photo} />
      )}
    />
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: "center", justifyContent: "center", padding: 24 },
  text: { fontSize: 16, marginBottom: 16, textAlign: "center" },
  photo: { width: SIZE, height: SIZE },
});