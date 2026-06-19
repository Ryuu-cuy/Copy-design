import {View, ScrollView, Text, StyleSheet} from 'react-native'
import {Ionicons} from '@expo/vector-icons'

const app = () => {
  const km = '(~ 1 km)'
  const kurung = ')'
  const km2 = '(~ 2 km)'
  return (
    <View style={{
      flex:1,
      alignItems:'center'
    }}>
     <View style={{flexDirection:'row'}}>
      <View style={styles.container1}>
        <Text style={styles.teksonline}>Aktif</Text>
      </View>
      <Ionicons name="notifications-outline" size={25} style={{
        marginTop:45,
        marginLeft:160
        }}/>
      <Ionicons name="menu-outline" size={25} style={{
        marginTop:45,
        marginLeft:10
        }}/>
     </View>
      <View style={styles.container2}>
        <Ionicons style={{marginTop:20,
          marginLeft:15
        }} name="megaphone-outline" size={20}/>
        <View>
          <Text style={styles.teks1c2}>Matikan mode hemat daya untuk melihat</Text>
          <Text style={styles.teks2c2}>lebih banyak pesanan di dekat anda</Text>
        </View>
        <Ionicons name="chevron-forward-outline" size={25} style={{marginTop:18,
          marginLeft:25
        }}/>
      </View>
      <View>
        <View style={styles.container3}>
          <Text style={styles.teks1c3}>{km} Pesanan Segera</Text>
        </View>
        <View style={styles.container4}>
          <View style={{
            flexDirection:'row',
            marginVertical:20,
            marginLeft:25
          }}>
            <View style={styles.container5}>
              <Ionicons style={{
              }} name="cube-outline" size={20}/>
              <Text style={{marginLeft:5}}>Barang</Text>
            </View>
            <View style={styles.container6}>
              <Text>Polling</Text>
            </View>
          </View>
          <View style={{flexDirection:'row'}}>
            <View>
              <Ionicons name="ellipse-outline" size={15} style={{marginTop:4,
                marginLeft:28
              }}/>
              <Ionicons name="location" size={20} color="rgb(252, 106, 9)" style={{marginTop:9,
                marginLeft:26
              }}/>
            </View>
            <View>
              <Text style={{
                fontWeight:'bold',
                marginBottom:10,
                fontSize:15,
                marginLeft:5
                }}>Cibitung</Text>
              <Text style={{
                fontWeight:'bold',
                marginLeft:5,
                fontSize:15
              }}>Serang</Text>
            </View>
          </View>
          <View style={{flexDirection:'row'}}>
            <Ionicons name="chatbox-ellipses-outline" size={20} style={{marginTop:40,
              marginLeft:28
            }}/>
            <Text style={{
              marginTop:40,
              marginLeft:5,
            }}>Bawain makanan :{kurung}</Text>
          </View>
          <View style={{flexDirection:'row'}}>
            <Ionicons name="cash-outline" size={25} color="rgb(252, 106, 9)" style={{marginLeft:10,
              marginTop:19
            }}/>
            <Text style={{
              fontWeight:'bold',
              fontSize:20,
              marginTop:15,
              marginLeft:180
            }}>Rp1.000.000</Text>
          </View>
        </View>
      </View>
      <View>
        <View style={styles.containercopy}>
          <Text style={styles.teks1c3}>{km2} Pesanan Segera</Text>
        </View>
        <View style={styles.container4}>
          <View style={{
            flexDirection:'row',
            marginVertical:20,
            marginLeft:25
          }}>
            <View style={styles.container5}>
              <Ionicons style={{
              }} name="cube-outline" size={20}/>
              <Text style={{marginLeft:5}}>Barang</Text>
            </View>
            <View style={styles.container6copy}>
              <Text>Prioritas</Text>
            </View>
          </View>  
          <View style={{flexDirection:'row'}}>
              <View>
                <Ionicons name="ellipse-outline" size={15} style={{marginTop:4,
                  marginLeft:28
                }}/>
                <Ionicons color="rgb(252, 106, 9)" name="location" size={20} style={{marginTop:9,
                  marginLeft:26
                }}/>
              </View>
              <View>
                <Text style={{
                  fontWeight:'bold',
                  marginBottom:10,
                  fontSize:15,
                  marginLeft:5
                }}>Cikarang</Text>
                <Text style={{
                  fontWeight:'bold',
                  marginLeft:5,
                  fontSize:15
                }}>Jakarta Pusat</Text>
              </View>
          </View>
            <View style={{flexDirection:'row'}}>
              <Ionicons name="chatbox-ellipses-outline" size={20} style={{marginTop:40,
                marginLeft:28
              }}/>
              <Text style={{
                marginTop:40,
                marginLeft:5,
              }}>Bawain bahan makanan</Text>
          </View>
          <View style={{flexDirection:'row'}}>
            <Ionicons name="wallet-outline" size={25} color="rgb(252, 106, 9)" style={{marginLeft:10,
              marginTop:19
            }}/>
            <Text style={{
              fontWeight:'bold',
              fontSize:20,
              marginTop:15,
              marginLeft:180
            }}>Rp2.000.000</Text>
          </View>
        </View>
      </View>
      <View style={styles.containernavbar}>
        <View style={{flexDirection:'row',
        justifyContent:'space-between'
        }}>
          <Ionicons style={{marginHorizontal:15}} name="download-outline" size={25}/>
          <Ionicons style={{marginHorizontal:15}} name="reader-outline" size={25}/>
          <Ionicons style={{marginHorizontal:15}} name="wallet-outline" size={25}/>
          <Ionicons style={{marginHorizontal:15}} name="clipboard-outline" size={25}/>
          <Ionicons style={{marginHorizontal:15}} name="person-circle-outline" size={25}/>
        </View>
        <View style={{flexDirection:'row'
        }}>
          <Text>Pesanan</Text>
          <Text style={{marginLeft:21}}>Riwayat</Text>
          <Text style={{marginLeft:26}}>Dompet</Text>
          <Text style={{marginLeft:34}}>Misi</Text>
          <Text style={{marginLeft:42}}>Profil</Text>
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container1:{
    backgroundColor:'white',
    width:120,
    justifyContent:'center',
    alignItems:'center',
    height:35,
    borderWidth:1,
    marginTop:40,
    marginRight:10,
    borderRadius:20,
    borderColor:'rgb(252, 106, 9)'
  },
  teksonline:{
    fontFamily:'inter',
    fontSize:15,
    color:'rgb(252, 106, 9)'
  },
  container2:{
    flexDirection:'row',
    backgroundColor:'white',
    marginVertical:20,
    height:60,
    width:360,
    elevation:5
  },
  teks1c2:{
    marginTop:10,
    marginLeft:10,
    fontSize:13
  },
  teks2c2:{
    marginLeft:10,
    fontSize:13
  },
  container3:{
    justifyContent:'center',
    height:35,
    width:350,
    backgroundColor:'rgb(252, 95, 23)',
    borderTopRightRadius:5,
    borderTopLeftRadius:5,
  },
  teks1c3:{
    marginLeft:5,
    fontWeight:'bold',
    color:'white'
  },
  container4:{
    width:350,
    height:230,
    elevation:10,
    backgroundColor:'rgb(244, 252, 245)',
    borderBottomLeftRadius:5,
    borderBottomRightRadius:5
  },
  container5:{
    flexDirection:'row',
    backgroundColor:'rgba(56, 58, 57, 0.1)',
    width:80,
    height:25,
    justifyContent:'center',
    alignItems:'center',
    borderRadius:5,
  },
  container6:{
    backgroundColor:'rgba(56, 58, 57, 0.1)',
    width:60,
    height:25,
    justifyContent:'center',
    alignItems:'center',
    borderRadius:5,
    marginLeft:10
  },
  container6copy:{
    backgroundColor:'rgba(56, 58, 57, 0.1)',
    width:70,
    height:25,
    justifyContent:'center',
    alignItems:'center',
    borderRadius:5,
    marginLeft:10
  },
  containercopy:{
    marginTop:10,
    justifyContent:'center',
    height:35,
    width:350,
    backgroundColor:'rgb(252, 95, 23)',
    borderTopRightRadius:5,
    borderTopLeftRadius:5,
  },
  containernavbar:{
    marginTop:45,
    backgroundColor:'white',
    width:345,
    height:60,
  }
})
export default app