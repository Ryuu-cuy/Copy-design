import { StyleSheet, Text, View, Image, TextInput, TouchableOpacity } from 'react-native';
import logo from '../ryu-app/assets/logolala.png'
import driver from '../ryu-app/assets/driver.png'

export default function App() {
  return (
    <View style={styles.container}>
      <Image source={logo} style={styles.logolala}/>
      <Image source={driver} style={styles.logodriver}/>
      <TextInput placeholder="   Nomor telepon" style={styles.input1}/>
      <TextInput placeholder="   Kata sandi" style={styles.input2}/>
      <Text style={styles.teks1}>Lupa kata sandi?</Text>
      <TouchableOpacity style={styles.tombolmasuk}>
        <Text style={styles.teksmasuk}>Masuk</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.tomboldaftar}>
        <Text style={styles.teksdaftar}>Daftar</Text>
      </TouchableOpacity>
      <Text style={styles.teksbawah}>Syarat & ketentuan Kebijakan Privasi</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  logolala:{
    width:200,
    height:45,
    marginTop:35,
    marginRight:166
  },
  logodriver:{
    width:380,
    height:300,
    marginTop:20
  },
  input1:{
    width:330,
    height:50,
    borderWidth:0.3,
    borderRadius:10,
    opacity:0.5,
  },
  input2:{
    marginTop:20,
    width:330,
    height:50,
    borderWidth:0.3,
    borderRadius:10,
    opacity:0.5,
  },
  teks1:{
    marginTop:25,
    marginRight:220,
    color:'rgb(255, 97, 5)'
  },
  tombolmasuk:{
    marginTop:25,
    height:50,
    width:330,
    backgroundColor:'rgba(218, 216, 215, 0.36)',
    borderRadius:10,
  },
  teksmasuk:{
    textAlign:'center',
    marginTop:15,
    fontWeight:'700'
  },
  teksdaftar:{
    textAlign:'center',
    marginTop:15,
    fontWeight:'700',
    color:'rgb(255, 97, 5)'
  },
  tomboldaftar:{
    marginTop:10,
    height:50,
    width:330,
    backgroundColor:'white',
    borderRadius:10,
    borderWidth:1,
    borderColor:'rgb(255, 97, 5)'
  },
  teksbawah:{
    color:'rgba(218, 216, 215, 1)',
    fontSize:12,
    marginTop:15
  }
});
