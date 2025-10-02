import { useState } from 'react'
import { ActivityIndicator, StyleSheet, Text, TextInput, TouchableOpacity, View, Modal, FlatList } from 'react-native'
import { Colors } from './shared/tokens'

export default function App() {
  const [input, setInput] = useState('')
  const [inputErrorStyle, setInputError] = useState({
    borderColor: "",
    borderWidth: 0
  })
  const [isloading, setIsLoading] = useState(false)
  const [isVisible, setModalVisible] = useState(false)
  const [fetchedDomains, renderDomains] = useState()
  
  const fetchUserDomains = async (wallet: string) => {
  try {
    if (!wallet) {return setInputError({borderColor: "red", borderWidth: 1})}
    setInputError({borderColor: "", borderWidth: 0})
    setIsLoading(true)
    setInput('')
    const res = await fetch('http://10.203.141.168:3000/get-domains', { // CHANGE local laptop ip
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ wallet })
    })
    const data = await res.json()
    if (!res.ok) {
      setInputError({borderColor: "red", borderWidth: 1})
      throw new Error(data.error || `Ошибка ответа ${res.status}`)
    }
    renderDomains(data)
    // console.log(data)
    setModalVisible(true)
  } catch (err) {
    return console.log(err) // server-side errors
  }
  finally {
    setIsLoading(false)
  }
};

  return (
    <View style={styles.container}>
        <View style={styles.content}>
          <Text style={styles.appTitle}>Система поиска Alldomains</Text>
          <View style={styles.form}>
            <Modal visible={isVisible} onRequestClose={() => {setModalVisible(false)}} transparent={true} animationType='fade'>
              <View style={styles.modalBackgroundContainer}>
                <Text style={styles.appTitle}>Результат поиска</Text>
                <FlatList 
                  data={fetchedDomains}
                  renderItem={({ item }) => (
                    <View style={styles.domainItem}>
                      <Text style={styles.modalText}>{item}</Text>
                    </View>
                  )}
                  keyExtractor={(item, index) => index.toString()}
                  numColumns={3}
                  />
                <TouchableOpacity style={styles.button} onPress={() => setModalVisible(false)}>
                  <Text style={styles.buttonText}>Закрыть</Text>
                  </TouchableOpacity>
              </View>
            </Modal>
            <TextInput style={[styles.inputBox, inputErrorStyle]} value={input} placeholder='Адрес кошелька' onChangeText={setInput} editable={!isloading} autoCorrect={false} />
            <TouchableOpacity style={styles.button} onPress={() => fetchUserDomains(input)} disabled={isloading}>
              {!isloading ? (
                <Text style={styles.buttonText}>Проверить</Text>
              ) : (
                <ActivityIndicator color={'#fff'} size={20}></ActivityIndicator>
              )}
            </TouchableOpacity>
          </View>
        </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.violetBackground,
    padding: 28
  },
  content: {
    alignItems: 'center',
    gap: 28
  },
  form: {
    gap: 22,
    alignSelf: 'stretch'
  },
  inputBox: {
    fontFamily: "Roboto",
    fontSize: 18,
    fontWeight: "400",
    fontStyle: "normal",
    color: "#49454F",
    paddingHorizontal: 20,
    borderRadius: 100,
    backgroundColor: Colors.inputDark
    },
  appTitle: {
    fontFamily: "Roboto",
    fontSize: 36,
    fontWeight: "500",
    fontStyle: "normal",
    lineHeight: 40,
    color: "#1D1B20"
  },
  button: {
    width: 120,
    height: 40,
    justifyContent: "center",
    alignSelf: "center",
    borderRadius: 100,
    backgroundColor: Colors.purpleButton
  },
  buttonText: {
    fontFamily: "Roboto",
    fontSize: 16,
    fontWeight: "500",
    fontStyle: "normal",
    textAlign: "center",
    color: "#fff"
  },
  modalBackgroundContainer: {
      flex: 1,
      gap: 15,
      backgroundColor: Colors.violetBackground,
      justifyContent: "center",
      alignItems: "center"
  },
  domainItem: {
    margin: 5,
    padding: 10,
    backgroundColor: "#ECE6F0",
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center'
  },
  modalText: {
    fontFamily: "Roboto",
    fontSize: 10,
    fontWeight: "500",
    color: "#1D1B20",
    textAlign: "center"
  },
});
