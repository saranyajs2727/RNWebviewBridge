// import React, {useRef, useState} from 'react';
// import {View, ActivityIndicator, StyleSheet} from 'react-native';
// import {WebView} from 'react-native-webview';

// export default function ChatScreen() {
//   const webviewRef = useRef(null);
//   const [loading, setLoading] = useState(true);

//   const brandName = 'BASSPRO';

//   const getSessionToken = () => {
//     return 'session_share_token_123456789';
//   };

//   // Only inject token for BASSPRO
//   const injectedJS =
//     brandName === 'BASSPRO'
//       ? `
//       (function() {
//         // Setup listener for Native Bridge messages
//         document.addEventListener("message", function(event) {
//           try {
//             const data = JSON.parse(event.data);
//             if (data.type === "SESSION_SHARE_TOKEN") {
//               console.log("✅ Received session_share_token in Storefront1:", data.token);

//               // Dispatch token into Redux (Storefront side will listen for this)
//               window.dispatchEvent(new CustomEvent("SESSION_SHARE_TOKEN_RECEIVED", { detail: data.token }));
//             }
//           } catch (err) {
//             console.error("❌ Error parsing session_share_token:", err);
//           }
//         });
//       })();
//       true;
//     `
//       : `
//       (function() {
//         console.log("ℹ️ Session token bridge disabled for brand:", "${brandName}");
//       })();
//       true;
//     `;

//   return (
//     <View style={styles.container}>
//       {loading && (
//         <View style={styles.loaderContainer}>
//           <ActivityIndicator size="large" color="#0000ff" />
//         </View>
//       )}

//       <WebView
//         ref={webviewRef}
//         source={{
//           uri: 'https://roblox.us-west-2.qa.cashstar.com/store',
//         }}
//         injectedJavaScript={injectedJS}
//         originWhitelist={['*']}
//         onMessage={event => {
//           console.log('Message from Web:', event.nativeEvent.data);
//         }}
//         style={styles.webview}
//         mixedContentMode="always"
//         sharedCookiesEnabled={true}
//         thirdPartyCookiesEnabled={true}
//         userAgent="Mozilla/5.0 (iPhone; CPU iPhone OS 15_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/15.0 Mobile/15E148 Safari/604.1"
//         onError={syntheticEvent => {
//           const {nativeEvent} = syntheticEvent;
//           console.warn('WebView error: ', nativeEvent);
//         }}
//         onHttpError={syntheticEvent => {
//           const {nativeEvent} = syntheticEvent;
//           console.warn('WebView HTTP error: ', nativeEvent.statusCode);
//         }}
//         onLoadStart={() => setLoading(true)}
//         onLoadEnd={() => setLoading(false)}
//       />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {flex: 1},
//   list: {flex: 1, marginBottom: 10},
//   appMsg: {alignSelf: 'flex-end', color: 'blue', marginVertical: 2},
//   webMsg: {alignSelf: 'flex-start', color: 'green', marginVertical: 2},
//   inputContainer: {flexDirection: 'row', alignItems: 'center'},
//   input: {
//     flex: 1,
//     borderWidth: 1,
//     borderColor: '#ccc',
//     marginRight: 5,
//     padding: 5,
//   },
//   webview: {height: 150, borderWidth: 1, borderColor: '#ccc', marginTop: 10},
//   loaderContainer: {
//     top: 0,
//     left: 0,
//     right: 0,
//     bottom: 0,
//     alignItems: 'center',
//     justifyContent: 'center',
//     flex: 1,
//     backgroundColor: 'rgba(255,255,255,0.6)', // semi-transparent overlay
//     zIndex: 1,
//   },
// });

// import React, {useRef, useState, useEffect} from 'react';
// import {View, ActivityIndicator, StyleSheet, Platform} from 'react-native';
// import {WebView} from 'react-native-webview';

// export default function StorefrontScreen() {
//   const webviewRef = useRef(null);
//   const [loading, setLoading] = useState(true);
//   if (
//     __DEV__ &&
//     Platform.OS === 'android' &&
//     typeof (WebView as any).setWebContentsDebuggingEnabled === 'function'
//   ) {
//     (WebView as any).setWebContentsDebuggingEnabled(true);
//   }

//   // Brand name (later you can make this dynamic)
//   const brandName = 'BASSPRO';

//   // Mock API call or secure storage fetch;

//   const getSessionToken = () => {
//     return Math.random().toString(36).substring(2) + Date.now().toString(36);
//   };

//   // 🔹 Send token to WebView after it loads
//   const sendSessionToken = () => {
//     if (brandName === 'BASSPRO' && webviewRef.current) {
//       const token = getSessionToken();

//       webviewRef.current.postMessage(
//         JSON.stringify({type: 'SESSION_SHARE_TOKEN', token}),
//       );
//       console.log('📤 Sent token to WebView:', 'kk');

//       // Inject JavaScript to display token and handle both formats
//       const script = `
//         (function() {
//           // Only inject if not already injected
//           // if (!window.tokenReceived) {
//             const div = document.createElement("div");
//             div.innerText = "Received token: ${token}";
//             div.style.position = "fixed";
//             div.style.top = "50px";
//             div.style.left = "10px";
//             div.style.padding = "8px 12px";
//             div.style.background = "yellow";
//             div.style.color = "black";
//             div.style.fontSize = "14px";
//             div.style.border = "1px solid black";
//             div.style.borderRadius = "4px";
//             div.style.zIndex = "9999";
//             document.body.appendChild(div);
//             window.tokenReceived = true;
//           // }
//         })();
//       `;

//       // Delay injection to ensure WebView is ready
//       setTimeout(() => {
//         webviewRef.current.injectJavaScript(script);
//       }, 1000);
//     }
//   };

//   // Updated injected JavaScript to handle both message formats
//   // Injected JS: sets up listener in the web page
//   const injectedJS = `
// (function() {
//   document.addEventListener('message', function(event) {
//     try {
//       var data = JSON.parse(event.data);
//       if (data.type === "SESSION_SHARE_TOKEN") {
//         // 🔹 Send back to React Native (debugging)
//         window.ReactNativeWebView.postMessage("✅ Token received in website: " + data.token);

//         // 🔹 Also dispatch a DOM message so the website code can listen
//         window.postMessage({ token: data.token }, "*");
//       }
//     } catch (e) {
//       console.error("Parsing error:", e);
//     }
//   });
// })();
// true;
// `;

//   return (
//     <View style={styles.container}>
//       {loading && (
//         <View style={styles.loaderContainer}>
//           <ActivityIndicator size="large" color="#0000ff" />
//         </View>
//       )}

//       <WebView
//         ref={webviewRef}
//         source={{
//           uri: 'https://liteamfinal.us-west-2.qa.cashstar.com/store/recipient?locale=en-us',
//         }}
//         injectedJavaScript={injectedJS}
//         originWhitelist={['*']}
//         onLoadEnd={() => {
//           setLoading(false);
//           sendSessionToken(); // send token once page finishes loading
//         }}
//         onMessage={event => {
//           console.log('📩 Message from Web:', event.nativeEvent.data);
//         }}
//         onError={syntheticEvent => {
//           console.warn('❌ WebView error:', syntheticEvent.nativeEvent);
//         }}
//         onHttpError={syntheticEvent => {
//           console.warn(
//             '❌ WebView HTTP error:',
//             syntheticEvent.nativeEvent.statusCode,
//           );
//         }}
//         mixedContentMode="always"
//         sharedCookiesEnabled={true}
//         thirdPartyCookiesEnabled={true}
//         userAgent="Mozilla/5.0 (iPhone; CPU iPhone OS 15_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/15.0 Mobile/15E148 Safari/604.1"
//         style={styles.webview}
//       />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {flex: 1},
//   webview: {flex: 1},
//   loaderContainer: {
//     position: 'absolute',
//     top: 0,
//     left: 0,
//     right: 0,
//     bottom: 0,
//     alignItems: 'center',
//     justifyContent: 'center',
//     backgroundColor: 'rgba(255,255,255,0.6)',
//     zIndex: 1,
//   },
// });

import React, {useRef, useState} from 'react';
import {View, ActivityIndicator, StyleSheet} from 'react-native';
import {WebView} from 'react-native-webview';

export default function StorefrontScreen() {
  const webviewRef = useRef(null);
  const [loading, setLoading] = useState(true);

  // 🔹 Generate random session token
  const getSessionToken = () => {
    return 'RANDOM_' + Math.floor(Math.random() * 1000000) + '_' + Date.now();
  };

  // 🔹 Handle messages coming from website
  const handleMessage = (event: {nativeEvent: {data: string}}) => {
    console.log('📩 Message from Web:', event.nativeEvent.data);
  };

  const st_token = () => {
    const token = getSessionToken();

    // Send message in a consistent format
    const messageData = JSON.stringify({
      type: 'SESSION_SHARE_TOKEN',
      token: token,
    });

    webviewRef.current?.postMessage(messageData);

    console.log('📤 Triggered SESSION_SHARE_TOKEN with token:', token);
    const script = `
      (function() {
        // Only inject if not already injected
        // if (!window.tokenReceived) {
          const div = document.createElement("div");
          div.innerText = "Received token: ${token}";
          div.style.position = "fixed";
          div.style.top = "50px";
          div.style.left = "10px";
          div.style.padding = "8px 12px";
          div.style.background = "yellow";
          div.style.color = "black";
          div.style.fontSize = "14px";
          div.style.border = "1px solid black";
          div.style.borderRadius = "4px";
          div.style.zIndex = "9999";
          document.body.appendChild(div);
          window.tokenReceived = true;
        // }
      })();
      
  `;

    setTimeout(() => {
      webviewRef.current.injectJavaScript(script);
    }, 1000);
  };

  // 🔹 Inject only what's needed to trigger the st_token request
  const injectedJS = `
  (function() {
    document.addEventListener('message', function(event) {
      try {
        var data = JSON.parse(event.data);

        if (data.type === "SESSION_SHARE_TOKEN") {
          // ✅ Forward SESSION_SHARE_TOKEN event to the website
          window.postMessage({ type: "SESSION_SHARE_TOKEN", token: data.token }, "*");
        }
      } catch (e) {
        console.error("Bridge parsing error:", e);
      }
    });
  })();
  true;
`;

  return (
    <View style={styles.container}>
      {loading && (
        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color="#0000ff" />
        </View>
      )}

      <WebView
        ref={webviewRef}
        source={{
          uri: 'https://liteamfinal.us-west-2.qa.cashstar.com/store/recipient?locale=en-us',
        }}
        injectedJavaScript={injectedJS}
        onMessage={handleMessage}
        onLoadEnd={() => {
          st_token();
          setLoading(false);
        }}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        mixedContentMode="always"
        sharedCookiesEnabled={true}
        thirdPartyCookiesEnabled={true}
        style={styles.webview}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {flex: 1},
  webview: {flex: 1},
  loaderContainer: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.6)',
    zIndex: 1,
  },
});
