import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  body: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#0049cb',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#F3F3F4',
    padding: 3,
    borderTopRightRadius: 12,
    borderTopLeftRadius: 12,
  },
  
  headerImageContainer: {
    height: 220,
  },

  headerImage: {
    width: '100%',
    height: '100%',
  },

  backButton: {
    position: 'absolute',
    top: 20,
    left: 20,
  },
  paragraph: {
    margin: 24,
    fontSize: 12,
    fontWeight: 'regular',
    textAlign: 'center',
  },

  countriesItems: {
    backgroundColor: '#FEFEFE',
    margin: 3,
    padding: 15,
    height: 75,
    borderRadius: 12,
    justifyContent: 'start',
    alignItems: 'center',
    flexDirection: 'row',
    gap: 13,
  },

  items: {
    backgroundColor: '#FEFEFE',
    margin: 3,
    padding: 15,
    height: 61,
    borderRadius: 12,
    justifyContent: 'start',
    alignItems: 'center',
    flexDirection: 'row',
    gap: 13,
  },

  description: {
    flex: 1,
    fontSize: 10,
    fontWeight: 'regular',
    gap: 3,
  },
  countryName: {
    textAlign: 'center',
    justifyContent: 'center',
    fontSize: 23,
    fontWeight: 'bold',
    marginBottom: 30,
  },

  flag: {
    marginTop: -30,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
