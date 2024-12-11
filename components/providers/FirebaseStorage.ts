import { storage } from "@/firebase";
import { getDownloadURL, ref, StorageReference, uploadBytes } from "firebase/storage";

export class FirebaseStorage {
  storage = storage;


  static async upload(file: File, path: string): Promise<StorageReference> {
    try {
      const storageRef = ref(storage, path);

      const snapshot = await uploadBytes(storageRef, file);


      return snapshot.ref;
    } catch (error) {
      console.error("Error uploading file:", error);
    }
  }

  /**
   * @description
   * Gets the publicly accessible URL of the image stored at the given path
   * in Firebase Storage.
   *
   * @param {string} path
   * The path to the image in Firebase Storage.
   *
   * @returns {Promise<string>}
   * A promise that resolves with the publicly accessible URL of the image.
   */
  static async getImageUrl(path: string): Promise<string> {
    const imageRef = ref(storage, path);

    const url = await getDownloadURL(imageRef);
    return url;
  }

  static async getDownloadLinkFromReference(storageReference: StorageReference) {
    const url = await getDownloadURL(storageReference);
    return url;
  }
}