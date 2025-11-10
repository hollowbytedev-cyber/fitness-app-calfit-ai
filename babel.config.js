module.exports = function (api) {
  api.cache(true);
  return {
    presets: ["babel-preset-expo"],
    plugins: [
      "expo-router/babel", // ✅ use this instead of "expo-router-babel"
      "react-native-reanimated/plugin", // must be last
    ],
  };
};
