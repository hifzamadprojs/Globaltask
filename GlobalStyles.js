import { StyleSheet } from 'react-native';

const GlobalStyles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: '#1e1f4b', 
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  titleText: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    marginBottom: 20,
  },
  button: {
   backgroundColor: '#ffffff',
    paddingVertical: 14,
    paddingHorizontal: 25,
    borderRadius: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 3,
  },
  buttonText: {
    color: '#0078ff',
    fontSize: 18,
    fontWeight: '600',
  },
});

export default GlobalStyles;
