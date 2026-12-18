const SDK_VERSION = "13.0.0";

export async function getFirebaseComments() {
  const [appSdk, firestore, { default: firebaseConfig }] = await Promise.all([
    import(`https://www.gstatic.com/firebasejs/${SDK_VERSION}/firebase-app.js`),
    import(`https://www.gstatic.com/firebasejs/${SDK_VERSION}/firebase-firestore.js`),
    import("./firebase-config.js")
  ]);
  const app = appSdk.getApps().find(existingApp => existingApp.name === "[DEFAULT]")
    || appSdk.initializeApp(firebaseConfig);

  return {
    db: firestore.getFirestore(app),
    collection: firestore.collection,
    addDoc: firestore.addDoc,
    getDocs: firestore.getDocs,
    limit: firestore.limit,
    orderBy: firestore.orderBy,
    query: firestore.query,
    serverTimestamp: firestore.serverTimestamp
  };
}
