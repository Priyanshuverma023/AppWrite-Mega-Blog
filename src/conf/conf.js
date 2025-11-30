const stripQuotes = (val) => {
  if (typeof val !== 'string') return String(val || '');
  return val.replace(/^\s*["']?/, '').replace(/["']?\s*$/, '');
};

const conf = {
  appwriteUrl: stripQuotes(import.meta.env.VITE_APPWRITE_URL),
  appwriteProjectId: stripQuotes(import.meta.env.VITE_APPWRITE_PROJECT_ID),

  appwriteDatabaseId: stripQuotes(import.meta.env.VITE_APPWRITE_DATABASE_ID),

  appwriteCollectionId: stripQuotes(import.meta.env.VITE_APPWRITE_COLLECTION_ID),

  appwriteBucketId: stripQuotes(import.meta.env.VITE_APPWRITE_BUCKET_ID),
};

export default conf;
