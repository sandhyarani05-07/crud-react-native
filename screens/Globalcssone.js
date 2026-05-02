// globalStyles.js

import { StyleSheet } from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
export const Globalcssone = StyleSheet.create({
  //-------------------------Globalcss component--------------------------------------------------------------------------    
  container: {
    flex: 1,
    backgroundColor: '#1A1A1A',
    height: '100%',
    width: '100%',
  },
  textone: {
    width: '100%',
    textAlign: 'right',
    right: '10%',
    top: '8%',
    fontSize: 18,
    color: '#535AFF',
    fontWeight: '400',
  },
  texttwo: {
    fontSize: 17,
    color: '#EDF6FF',
    width: '78%',
    top: '12%',
    left: '10%',
    fontWeight: '500',
  },
  viewtwo: {
    width: '100%',
    top: '15%',
    flexDirection: 'column',
    paddingLeft: '11%',
  },
  paymentOption: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  image: {
    marginRight: 10,
    width: 50,
    height: 50,
  },
  imagetext: {
    fontSize: 17,
    color: '#EDF6FF',
    fontWeight: '400',
    left: 10,
  },
  button: {
    width: '80%',
    height: '7%',
    backgroundColor: '#000000',
    top: '52%',
    left: '10%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttontext: {
    color: '#EDF6FF',
    fontSize: 17,
    fontWeight: '700',
    textAlign: 'center',
  },
  //----------------------------------------Dothislater component--------------------------------------------------------
  dtl_scrollview: {
    paddingBottom: '20%',
    backgroundColor: '#1A1A1A',
    height: 896,
  },
  dtl_container: {
    flex: 1,
    backgroundColor: '#1A1A1A',
    height: '100%',
    width: '100%',
    paddingTop: '0%',
  },
  dtl_viewone: {
    backgroundColor: '#000000',
    height: '23%',
  },
  dtl_iconone: {
    marginTop: '15%',
    fontSize: 25,
    color: '#979797',
    paddingLeft: '7%',
  },
  dtl_textone: {
    color: '#EDF6FF',
    fontSize: 48,
    fontWeight: '300',
    paddingTop: '5%',
    paddingLeft: '7%',
  },
  dtl_viewtwo: {
    backgroundColor: '#1A1A1A',
    flexDirection: 'column',
    borderBottomColor: '#979797',
    borderBottomWidth: 0.3,
    paddingBottom: '6%'
  },
  dtl_viewtwo_textone: {
    color: '#535AFF',
    fontSize: 18,
    paddingLeft: '7%',
    paddingTop: '6%',
    borderBottomColor: '#979797',
    borderBottomWidth: 0.3,
    paddingBottom: '6%'
  },
  dtl_viewtwo_texttwo: {
    color: '#EDF6FF',
    fontSize: 18,
    paddingLeft: '7%',
    fontWeight: '400',
    paddingTop: '6%',
  },
  dtl_personal: {
    marginTop: '6%',
    flexDirection: "row",
    paddingLeft: '6%',
    alignItems: 'center',
  },
  dtl_imageone: {
    width: 45,
    height: 45,
  },
  dtl_personaltext: {
    color: '#EDF6FF',
    paddingLeft: '7%',
    fontSize: 18,
  },
  dtl_business_text: {
    paddingLeft: '7%',
  },
  dtl_businesstextone: {
    width: '100%',
    fontSize: 18,
    color: '#535AFF',
  },
  dtl_businesstext_two: {
    color: '#DADADA',
    fontSize: 14,
  },
  dtl_promotionsimage: {
    width: 50,
    height: 32,
  },
  dtl_promotions_text: {
    color: '#535AFF',
    fontSize: 18,
    fontWeight: '400',
    paddingLeft: '7%',
    paddingTop: '6%',
  },
  dtl_vouchers_text: {
    color: '#535AFF',
    fontSize: 18,
    fontWeight: '400',
    paddingLeft: '7%',
    paddingTop: '6%',
    paddingBottom: '40%'
  },
  //----------------------------Mapfunc.js-------------------------------------------------------------------------
  mf_container: {
    flex: 1,
    backgroundColor: '#1A1A1A',
    width: '100%',
  },
  mf_arrowicon: {
    fontSize: 25,
    marginTop: '15%',
    color: '#979797',
    left: '7%',
  },
  mf_pickup_drop: {
    flexDirection: 'row',
    width: '100%',
    top: '4%',
  },
  mf_inputtextone: {
    color: '#979797',
    width: 300,
    height: 40,
    backgroundColor: 'black',
    paddingLeft: '5%',
    marginLeft: '5%',
    marginTop: 5,
    fontSize: 18,
  },
  mf_pick_drop_image: {
    marginLeft: '7%',
    marginTop: '5%'
  },
  mf_map_image: {
    width: '100%',
    height: '100%',
    marginTop: '15%'
  },
  map: {
    flex: 1,
  },
  //-------------------carrent component---------------------------------------------------------------
  car_container: {
    flex: 1,
    height: '100%',
    backgroundColor: '#FF5722',
    alignItems: 'center',
    justifyContent: 'center'
  },
  car_viewone: {
    width: '25%',
    height: '12%',
    backgroundColor: '#FF5722',
    borderColor: 'white',
    borderWidth: 5,
    borderRadius: 100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  carimage: {
    width: '70%',
    height: '70%',
  },
  cartext: {
    color: '#FDFDFD',
    fontSize: 45,
    fontWeight: '700',
    top: '1%',
  },
  //-----------------------carone component-------------------------------------------------------------------------
  co_container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: 'white',
    height: '100%',
    width: '100%',
  },
  co_carrentone: {
    width: '90%',
    height: '35%',
    top: '10%',
  },
  co_carrenttext_one: {
    fontSize: 24,
    width: '100%',
    fontWeight: '500',
    textAlign: 'center',
    marginTop: '43%'
  },
  co_carrenttext_four: {
    fontSize: 24,
    width: '100%',
    fontWeight: '500',
    textAlign: 'center',
  },
  co_carrenttext_two: {
    top: '7%',
    fontSize: 15,
    color: '#7D848D',
    width: '100%',
    textAlign: 'center',
  },
  co_viewone: {
    marginTop: '35%',
    flexDirection: 'row',
  },
  co_icon1: {
    backgroundColor: '#FF5722',
    borderRadius: 9,
    color: '#FF5722',
    fontSize: 10,
    width: 20,
  },
  co_icon2: {
    backgroundColor: '#ffad99',
    borderRadius: 9,
    color: '#ffad99',
    fontSize: 10,
    marginLeft: '2%'
  },
  co_viewtwo: {
    flexDirection: 'row',
    marginTop: '10%',
  },
  co_viewtwotext: {
    fontSize: 18,
    fontWeight: '600',
  },
  co_touch: {
    borderColor: '#FF5722',
    backgroundColor: '#FF5722',
    borderWidth: 1,
    width: '18%',
    borderRadius: 5,
    marginLeft: '55%'
  },
  co_touchtext: {
    padding: 5,
    color: 'white',
    textAlign: 'center',
    justifyContent: 'center',
    fontSize: 17,
  },
  //---------------------------------------cartwo component----------------------------
  ct_carrentone: {
    width: '92%',
    height: '30%',
    marginBottom: '10%',
    top: '15%',
  },
  ct_icon1: {
    backgroundColor: '#FF5722',
    borderRadius: 9,
    color: '#FF5722',
    fontSize: 10,
    width: 20,
    marginLeft: '2%',
  },
  //--------------------carthree component--------------------------------------------
  cth_carrentone: {
    width: '92%',
    height: '30%',
    marginBottom: '9%',
    top: '15%',
  },
  //--------------------------------carsignup component -------------------------------------------------------
  cs_container: {
    flexWrap: 'wrap',
    width: wp('100%'),
    height: hp('100%'),
    backgroundColor: 'white',
  },
  cs_textone: {
    fontSize: hp('4%'),
    fontWeight: 'bold',
    textAlign: 'center',
    width: wp('100%'),
    paddingTop: hp('3%'),
  },
  cs_texttwo: {
    fontSize: hp('2.2%'),
    fontWeight: '500',
    textAlign: 'center',
    width: wp('100%'),
    paddingTop: hp('3%'),
    color: 'gray',
  },
  cs_viewone: {
    paddingTop: hp('3%'),
    width: wp('100%'),
    justifyContent: 'center',
    alignItems: 'center',
  },
  cs_textinputone: {
    width: wp('90%'),
    height: hp('6%'),
    borderWidth: 1,
    borderColor: '#C4C8CB',
    borderRadius: 10,
    marginTop: hp('3%'),
    paddingLeft: wp('4%'),
    fontWeight: '500',
    fontSize: hp('2.2%'),
  },
  cs_texthree: {
    fontWeight: '500',
    fontSize: hp('2.2%'),
    color: 'gray',
    width: wp('90%'),
    textAlign: 'right',
    paddingTop: hp('2%'),
  },
  cs_touch: {
    width: wp('90%'),
    height: hp('6%'),
    backgroundColor: '#FF5722',
    borderRadius: 10,
    justifyContent: 'center',
    top: hp('4%'),
  },
  cs_touchtext: {
    fontSize: hp('2.2%'),
    color: 'white',
    textAlign: 'center',
    fontWeight: '500',
  },
  cs_viewtwo: {
    alignItems: 'center',
    width: wp('100%'),
    top: hp('10%'),
    flexDirection: 'row',
    paddingLeft: wp('6%'),
  },
  cs_viewthree: {
    borderBottomColor: 'gray',
    borderBottomWidth: 0.5,
    width: wp('38%'),
  },
  cs_viewfour: {
    borderBottomColor: 'gray',
    borderBottomWidth: 0.5,
    width: wp('38%'),
    left: hp('4%'),
  },
  cs_viewtwotext: {
    left: hp('2%'),
    fontSize: hp('2.2%'),
    color: 'gray',
    fontWeight: '500',
  },
  cs_viewfive: {
    width: wp('100%'),
    flexDirection: 'row',
    paddingTop: hp('17%'),
    paddingLeft: hp('3%'),
  },
  cs_viewfivetouch: {
    width: wp('25%'),
    height: hp('7%'),
    borderColor: '#C4C8CB',
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: hp('1.5%'),
    borderRadius: 10,
  },
  cs_iconone: {
    fontSize: hp('4%'),
    color: '#0084CC',
  },
  cs_icontwo: {
    fontSize: hp('4%'),
  },
  cs_iconthree: {
    fontSize: hp('4%'),
  },
  cs_lasttext: {
    fontSize: hp('2.2%'),
    width: wp('100%'),
    textAlign: 'center',
    paddingTop: hp('10%'),
    color: 'gray',
    fontWeight: '500',
  },
  cs_lasttouchtext: {
    color: 'blue',
    fontWeight: '500',
    fontSize: hp('2.2%'),
    top: hp('0.5%'),
    paddingLeft: hp('0.5%'),
  },
  //-----------------------------------account settings component----------------------------------------------
  as_container: {
    flex: 1,
    backgroundColor: '#1A1A1A',
    height: '100%',
    width: '100%',
    paddingTop: '0%',
  },
  as_viewone: {
    backgroundColor: '#000000',
    height: '23%',
  },
  as_iconone: {
    marginTop: '15%',
    fontSize: 25,
    color: '#979797',
    left: '7%',
  },
  as_textone: {
    width: '100%,',
    color: '#EDF6FF',
    fontSize: 48,
    fontWeight: '300',
    paddingTop: '5%',
    paddingLeft: '7%',
  },
  as_viewtwo: {
    width: '100%',
    flexDirection: 'row',
    paddingTop: '5%',
    paddingLeft: '7%',
  },
  as_viewtwotext: {
    paddingLeft: '5%',
    paddingTop: '1%',
    width: '60%',
  },
  as_viewtwotextone: {
    fontSize: 21,
    color: '#EDF6FF',
    paddingTop: '2%',
    fontWeight: '400',
  },
  as_text: {
    color: '#979797',
    fontSize: 18,
    fontWeight: '400',
    paddingLeft: '7%',
    paddingTop: '5%',
  },
  as_profileimage: {
    width: '20%',
    height: '100%'
  },
  as_viewthreeone: {
    flexDirection: 'row',
    paddingLeft: '7%',
    paddingTop: '5%',
    width: '100%',
    flexWrap: 'wrap',
  },
  as_viewthreeonetext: {
    fontSize: 14,
    color: '#DADADA',
    fontWeight: '400',
    paddingLeft: '7%',
  },
  as_texttwo: {
    color: '#535AFF',
    fontSize: 18,
    fontWeight: '400',
    paddingLeft: '7%',
    paddingTop: '7%'
  },
  as_viewfive: {
    paddingTop: '7%',
    paddingLeft: '7%',
  },
  as_fivetext: {
    color: '#EDF6FF',
    fontSize: 18,
    fontWeight: '400',
    paddingTop: '2.5%',
  },
  as_fivetextone: {
    color: '#979797',
    fontSize: 14,
    fontWeight: '400',
    paddingTop: '2.5%',
    width: '100%',
  },
  //--------------------------carhome component------------------------------
  ch_container: {
    flex: 1,
    backgroundColor: 'white',
  },
  ch_baricon: {
    width: wp('33%'),
    left: hp('2%'),
  },
  chdrawerContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '50%',
    height: '100%',
    backgroundColor: '#FF5722',
    zIndex: -1,
    flexDirection: 'column',
  },
  ch_iconContainer: {
    position: 'absolute',
    top: hp('3%'),
    left: hp('0%'),
    zIndex: 2,
  },
  ch_viewtwo: {
    flexDirection: 'row',
    top: hp('2%'),
    width: wp('90%'),
    height: hp('7%'),
    alignItems: 'center',
    left: hp('2%'),
  },
  ch_twotouch: {
    width: wp('12.5%'),
    height: hp('6%'),
    borderRadius: hp('8%'),
    backgroundColor: '#E3E6E8',
    justifyContent: 'center',
    alignItems: 'center',
  },
  ch_location: {
    fontSize: hp('5%'),
  },
  ch_search: {
    fontSize: hp('3%'),
    color: 'gray',
  },
  ch_textinput: {
    fontSize: hp('2.5%'),
    width: wp('60%'),
  },
  ch_textinput: {
    fontSize: hp('2.5%'),
    width: wp('60%'),
  },
  ch_bell: {
    fontSize: hp('4%'),
    color: 'black',
  },
  ch_mike: {
    fontSize: hp('3%'),
    color: 'gray',
  },
  ch_viewthree: {
    flexDirection: 'row',
    top: hp('3%'),
    borderWidth: 0.3,
    width: wp('90%'),
    height: hp('7%'),
    borderColor: 'black',
    alignItems: 'center',
    borderColor: '#DFE1E3',
    borderRadius: hp('6%'),
    backgroundColor: '#E3E6E8',
    left: hp('2%'),
  },
  ch_threetouch: {
    width: wp('12.5%'),
    height: hp('6%'),
    borderRadius: hp('8%'),
    justifyContent: 'center',
    alignItems: 'center',
  },
  ch_viewfour: {
    top: hp('7%'),
    width: wp('100%'),
    flexDirection: 'column',
    left: hp('2%'),
  },
  ch_viewfourone: {
    flexDirection: 'row',
  },
  ch_viewfourtextone: {
    fontSize: hp('2.5%'),
    fontWeight: '500',
    width: wp('50%'),
  },
  ch_viewfourtexttwo: {
    fontSize: hp('2%'),
    fontWeight: '500',
    color: '#FF5722',
    width: wp('44%'),
    paddingLeft: hp('12%'),
  },
  ch_viewfourtwo: {
    width: wp('100%'),
    flexDirection: 'row',
    marginLeft: hp('0%'),
    top: hp('3%'),
  },
  ch_carmodel: {
    width: wp('20%'),
    height: hp('15%'),
    borderWidth: 1,
    borderColor: 'gray',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: hp('2%'),
    borderRadius: 20,
  },
  ch_merceds: {
    width: wp('15%'),
    height: hp('10%'),
    objectFit: 'contain',
  },
  ch_cartext: {
    fontWeight: '500',
    color: '#303030',
  },
  ch_viewless: {
    width: wp('100%'),
    flexWrap: 'wrap',
    flexDirection: 'column',
    bottom: hp('2%'),
  },
  ch_viewlessone: {
    width: wp('100%'),
    flexDirection: 'row',
    top: hp('2%'),
  },
  ch_fourcars: {
    flexDirection: 'row',
  },
  ch_flatlistContainer: {
    width: wp('92%'),
    flex: 1,
    top: 110,
    height: 280,
    zIndex: -1,
    position: "relative",
    marginRight: hp('2%'),
    left: hp('2%'),
  },
  flatlistContent: {
    paddingHorizontal: 10,
  },
  ch_imageContainer: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#FAFAFA',
    borderRadius: 8,
    padding: 10,
    height: 230,
    margin: 5,
    width: wp('40%')
  },
  ch_image: {
    objectFit: 'contain',
    width: '100%',
    height: 120,
    resizeMode: 'cover',
    borderRadius: 8,
    backgroundColor: '#FAFAFA',
  },
  ch_imageContent: {
    fontSize: 19,
    fontWeight: 'bold',
  },
  ch_price: {
    color: '#FF5722',
    fontSize: hp('2%'),
    top: hp('1.5%'),
  },
  ch_priceone: {
    color: 'gray',
    fontSize: hp('2%'),
  },
  ch_ratingContainer: {
    flexDirection: 'row',
    top: hp('1%'),
  },
  ch_ratings: {
    fontSize: hp('2%'),
    color: '#FF5722',
  },
  ch_imageText: {
    fontWeight: '500',
    color: '#303030',
    fontSize: hp('2%'),
  },
  ch_additionalContentContainer: {
    top: hp('2%'),
  },
  ch_flattext: {
    fontSize: hp('2.5%'),
    fontWeight: '500',
    width: wp('50%'),
    bottom: hp('2%'),
  },
  ch_bottomtabs: {
    flexDirection: 'row',
    width: wp('100%'),
    top: hp('84.4%'),
    backgroundColor: '#F5F5F5',
    height: 65,
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
  },
  ch_bthome: {
    width: wp('25%'),
    alignItems: 'center'
  },
  ch_bticon: {
    fontSize: hp('3.5%'),
    color: '#313131'
  },
  ch_bticonhome: {
    fontSize: hp('3.5%'),
    color: '#FF5722'
  },
  ch_bttexthome: {
    fontSize: hp('2%'),
    fontWeight: '500',
    color: '#FF5722'
  },
  ch_bticonthree: {
    fontSize: hp('4%'),
    color: '#313131'
  },
  ch_bttext: {
    fontSize: hp('2%'),
    fontWeight: '500'
  },
  //----------------------------carprofiles component------------------------------------
  cp_text: {
    fontSize: hp('2.5%'),
    color: 'white',
    left: hp('3%')
  },
  cp_touch: {
    flexDirection: 'row',
    top: hp('10%'),
    paddingTop: hp('2%'),
  },
  cp_icon: {
    fontSize: hp('3%'),
    paddingTop: hp('0.2%'),
    left: hp('2%'),
    color: 'white',
  },
  cf_icon: {
    fontSize: hp('3.4%'),
    left: hp('2%'),
    color: 'white',
  },
  cpolicy_icon: {
    fontSize: hp('3.4%'),
    left: hp('2%'),
    color: 'white',
  },
  //--------------------------------------------crp component-----------------------------------------------------
  crp_container: {
    flex: 1,
    backgroundColor: 'white',
    width: wp('100%'),
  },
  crp_viewone: {
    width: wp('90%'),
    flexDirection: 'row',
    top: hp('2%'),
  },
  crp_voto: {
    width: wp('12%'),
    height: hp('6%'),
    backgroundColor: '#F3F3F3',
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    left: hp('2%'),
  },
  crp_la: {
    fontSize: hp('3%'),
    color: '#424242',
  },
  crp_vot: {
    fontSize: hp('2.6%'),
    fontWeight: '500',
    width: wp('66%'),
    textAlign: 'center',
    left: hp('3%'),
    top: hp('1%'),
  },
  crp_pencil: {
    fontSize: hp('3%'),
    color: '#FF5722',
  },
  crp_viewtwo: {
    alignItems: 'center',
    top: hp('5%'),
  },
  crp_image: {
    width: wp('30%'),
    height: hp('15%'),
    position: 'relative',
    borderRadius: 80,
  },
  crp_vtt: {
    fontSize: hp('3%'),
    fontWeight: '500',
    top: hp('1%'),
  },
  crp_viewthree: {
    top: hp('10%'),
    flexDirection: 'column',
  },
  crp_vthto: {
    flexDirection: 'row',
    width: wp('85%'),
    left: hp('3%'),
    alignItems: 'center',
    borderBottomColor: '#F9F9F9',
    borderBottomWidth: 1,
    paddingBottom: 15,
    height: hp('7%'),
  },
  crp_vtp: {
    fontSize: hp('3%'),
    width: wp('10%'),
    color: 'black',
  },
  crp_vtpt: {
    fontSize: hp('2.2%'),
    width: wp('72%'),
    fontWeight: '500',
  },
  crp_vtla: {
    color: '#FF5722',
    fontSize: hp('3%'),
  },
  crp_bottomtabs: {
    flexDirection: 'row',
    width: wp('100%'),
    // top: hp('92%'),
    backgroundColor: '#F5F5F5',
    height: 65,
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
    bottom:hp('0%')
  },
  crp_bticon: {
    fontSize: hp('3.5%'),
    color: '#FF5722'
  },
  crp_bttext: {
    fontSize: hp('2%'),
    fontWeight: '500',
    color: '#FF5722',
  },
  //-----------------------------------crm component------------------------------------------
  crm_vtti: {
    fontSize: hp('2.2%'),
    fontWeight: '500',
    left: hp('1.5%')
  },
  crm_viewtwo: {
    backgroundColor: '#F5F5F5',
    width: wp('90%'),
    height: hp('6%'),
    borderRadius: 15,
    top: hp('5%'),
    alignItems: 'center',
    left: hp('2%'),
    flexDirection: 'row',
    position:'relative',
    zIndex:1,

  },
  crm_search: {
    fontSize: hp('4%'),
    color: 'gray',
    left: hp('1%')
  },
  crm_wione: {
    width: wp('15%'),
    height: hp('7.5%'),
    borderRadius: 30,
  },
  crm_viewthree: {
    top: hp('5%'),
    height:700,
    position:'relative',
    zIndex:-1,
    
  },
  crm_chatone: {
    flexDirection: 'row',
    left: hp('2%'),
  },
  crm_covt: {
    flexDirection: 'column',
    left: hp('2%'),
    justifyContent: 'center'
  },
  crm_nameone: {
    fontSize: hp('2.5%'),
    fontWeight: '500',
  },
  crm_message: {
    color: 'gray',
    fontWeight: '500',
  },
  crm_messages: {
    color: 'gray',
    fontWeight: '500',
    left: hp('8%'),
  },
  crm_messagess: {
    color: 'gray',
    fontWeight: '500',
    left: hp('3%'),
  },
  crm_you: {
    fontSize: hp('2.1%'),
    color: '#585858',
  },
  crm_coicon: {
    color: '#009EFF',
    fontSize: hp('2%'),
  },
  crm_coicono: {
    color: '#585858',
    fontSize: hp('2%'),
  },
  crm_touch: {
    marginTop: hp('3%'),
   
  },
  //--------------------crb component--------------------------------------------------
  crb_viewthree: {
    borderTopWidth: 2,
    width: wp('20%'),
    borderTopColor: '#FF5722',
    top: hp('6%'),
    left: hp('2%'),
  },
  crb_viewtwo: {
    flexDirection: 'row',
    top: hp('5%'),
  },
  crb_viewtt: {
    fontSize: hp('2.2%'),
   
    
    fontWeight: '500',
    width: wp('36%')
  },
  crb_viewtto: {
    fontSize: hp('2.2%'),
    color: '#FF5722',
    fontWeight: '500',
    width: wp('39%'),
    left: hp('2%'),
  },
  crb_viewfour: {
    height: hp('47%'),
    width: wp('90%'),
    top: hp('10%'),
    borderWidth: 2,
    left: hp('2%'),
    borderRadius: 10,
    borderColor: '#EAEAEA',
  },
  crb_vfci: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#EAEAEA',
    width: wp('80%'),
    left: hp('2%')
  },
  crb_vfss: {
    width: wp('26%'),
    height: hp('10%'),
    objectFit: 'cover'
  },
  crb_vfit: {
    fontSize: hp('2.3%'),
    fontWeight: '500',
  },
  crb_vfo: {
    left: hp('1.5%')
  },
  crb_vftt: {
    fontSize: hp('2.2%'),
    fontWeight: '500',
    color: '#FF5722',
  },
  crb_vfday: {
    fontSize: hp('2.2%'),
    fontWeight: '500',
    color: 'gray'
  },
  crb_vfri: {
    fontSize: hp('2.2%')
  },
  crb_vfsd: {
    flexDirection: 'row',
    top: hp('2%'),
  },
  crb_vfsdone: {
    flexDirection: 'row',
    top: hp('3%'),
  },
  crb_vfsdto: {
    fontSize: hp('1.8%'),
    color: '#7B7B7B',
    width: wp('40%'),
    left: hp('2%'),
    fontWeight: 'bold'
  },
  crb_vfsdtt: {
    fontSize: hp('1.8%'),
    fontWeight: 'bold',
    left: hp('8%'),
    color: '#252525',
  },
  crb_border: {
    borderBottomColor: '#EAEAEA',
    width: wp('80%'),
    left: hp('2%'),
    borderBottomWidth: 1,
    top: hp('5%'),
  },
  crb_viewfive: {
    top: hp('7%'),
  },
  crb_fiveone: {
    flexDirection: 'row',
    left: hp('2%'),
    alignItems: 'center',
  },
  crb_fivetwo: {
    width: wp('52%'),
  },
  crb_fivetwoone: {
    width: wp('52%'),
    top: hp('2%'),
  },
  crb_fiveonetext: {
    fontSize: hp('1.8%'),
    color: '#7B7B7B',
    fontWeight: 'bold',
  },
  crb_fiveonetextone: {
    fontSize: hp('1.8%'),
    color: '#7B7B7B',
    fontWeight: 'bold',
    top: hp('2%'),
  },
  crb_fivetwotext: {
    textAlign: 'right',
    fontSize: hp('1.8%'),
    color: '#252525',
    fontWeight: 'bold',
  },
  crb_viewsix: {
    flexDirection: 'row',
    width: wp('80%'),
    left: hp('4%'),
    borderTopWidth: 1,
    borderTopColor: '#EAEAEA',
  },
  crb_viewsixtouch: {
    width: wp('37%'),
    height: hp('6%'),
    backgroundColor: '#FF5722',
    marginLeft: hp('3%'),
    top: hp('2%'),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
  },
  crb_viewsixtouchone: {
    width: wp('37%'),
    height: hp('6%'),
    backgroundColor: '#F7C9BA',
    marginLeft: hp('0%'),
    top: hp('2%'),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
  },
  crb_viewsixtextone: {
    color: '#FF5722',
    fontSize: hp('2%'),
    fontWeight: '500',
  },
  crb_viewsixtexttwo: {
    color: 'white',
    fontSize: hp('2%'),
    fontWeight: '500',
  },
  //------------------------------------car details component----------------------------
  cd_vot: {
    fontSize: hp('2.6%'),
    fontWeight: '500',
    width: wp('50%'),
    textAlign: 'center',
    left: hp('6%'),
    top: hp('1%')
  },
  cd_heart: {
    width: wp('12%'),
    height: hp('6%'),
    backgroundColor: '#F3F3F3',
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    left: hp('2%'),
    marginLeft: hp('1%')
  },
  cd_viewtwo: {
    width: wp('90%'),
    backgroundColor: '#F3F3F3',
    height: hp('30%'),
    top: hp('5%'),
    borderRadius: 20,
    left: hp('2.2%'),
  },
  cd_imageview: {
    top: hp('2%'),
    alignItems: 'center',
    justifyContent: 'center',
    width: wp('90%'),
    height: hp('25%')
  },
  cd_heart_icon: {
    color: 'black',
    fontSize: hp('2.8%')
  },
  cd_image: {
    width: wp('100%'),
    height: hp('30%')
  },
  cd_viewthree: {
    height: 380,
    top: hp('7%'),
    width: wp('100%'),
    flexDirection: 'column',
  },
  cd_threetwo: {
    flexDirection: 'row',
    left: hp('2.2%'),
    top: hp('0.5%'),
  },
  cd_threeonetext: {
    left: hp('2.2%'),
    fontSize: hp('3.5%'),
    fontWeight: '500',
    width: wp('50%'),
  },
  cd_threeicon: {
    top: hp('0.5%'),
    color: 'gold',
    fontSize: hp('2%'),
    marginLeft: hp('0.3%'),
  },
  cd_threetext: {
    fontSize: hp('2%'),
    left: hp('1%'),
    fontWeight: '500',
    color: 'gray',
  },
  cd_threethree: {
    left: hp('9%'),
    top: hp('2%'),
  },
  cd_rupee: {
    fontSize: hp('2.5%'),
    color: '#FF5722',
  },
  cd_rupeeicon: {
    fontSize: hp('2.5%'),
    color: '#FF5722',
  },
  cd_rupeetext: {
    color: 'gray'
  },
  cd_threelasttext: {
    fontSize: hp('2%'),
    fontWeight: '500',
    left: hp('2.2%'),
    top: hp('3%'),
  },
  cd_viewfour: {
    width: wp('100%'),
    flexDirection: 'row',
    top: hp('5%'),
    left: hp('2.2%'),
  },
  cd_chandu: {
    width: wp('15%'),
    height: hp('7.5%'),
    position: 'relative',
    borderRadius: 80,
  },
  cd_column: {
    flexDirection: 'column',
  },
  cd_threeone: {
    flexDirection: 'row',
  },
  cd_row: {
    flexDirection: 'row',
  },
  cd_premchand: {
    fontSize: hp('2.2%'),
    fontWeight: "500",
    left: hp('2.2%'),
  },
  cd_locationtext: {
    fontSize: hp('2.2%'),
    fontWeight: '500',
    left: hp('1.2%'),
    color: 'gray',
    width: wp('50%')
  },
  cd_location: {
    fontSize: hp('3%'),
    color: 'gray',
  },
  cd_candm: {
    flexDirection: 'row',
  },
  cd_candmtouch: {
    width: wp('10%'),
    height: hp('5%'),
    backgroundColor: '#EAEAEA',
    borderRadius: 20,
    marginLeft: hp('1%'),
    alignItems: 'center',
    justifyContent: 'center',
  },
  cd_call: {
    fontSize: hp('3%'),
    color: 'gray',
  },
  cd_description: {
    top: hp('7%'),
  },
  cd_descriptiontext: {
    fontSize: hp('2.5%'),
    fontWeight: '500',
    left: hp('2%'),
  },
  cd_desc_text: {
    top: hp('2%'),
    fontSize: hp('1.8%'),
    fontWeight: '500',
    color: 'gray',
    lineHeight: hp('2.7%'),
    left: hp('2%'),
    width: wp('92.6%'),
    height: hp('20%'),
  },
  cd_readmore_to: {
    top: hp('10%'),
  },
  cd_readmore: {
    color: '#FF5722',
    top: 5,
    fontWeight: '500',
  },
  cd_last: {
    bottom: hp('2%'),
  },
  cd_rent_touch: {
    backgroundColor: '#FF5722',
    width: wp('90%'),
    height: hp('7%'),
    borderRadius: 10,
    left: hp('2.2%'),
    alignItems: 'center',
    justifyContent: 'center',
  },
  cd_sharemodalContainer:{
    width:wp('30%'),
    backgroundColor:'#DADADA',
    position:'absolute',
    zIndex:1,
    left:hp('30%'),
    top:hp('10%'),
  },
  cd_sharemodalContent:{
    alignItems:'center',
  },
  cd_sharemodalContenttext:{
    fontSize:hp('2.2%'),
    paddingTop:10,
  },
  //-------------------car booking component final---------------------------
  carbooking_container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#BFBFBF',
  },
  carbooking_viewone: {
    width: wp('80%'),
    height: hp('40%'),
    backgroundColor: 'white',
    borderRadius: 20,
    alignItems: 'center',
  },
  carbooking_image: {
    fontSize: hp('15%'),
    color: '#FF5722',
    top: hp('2.5%')
  },
  carbooking_textone: {
    fontSize: hp('2.6%'),
    fontWeight: '500',
    top: hp('3%'),
  },
  carbooking_texttwo: {
    top: hp('4%'),
    fontSize: hp('2%'),
    color: '#909090',
    fontWeight: '500',
  },
  carbooking_viewtwo: {
    flexDirection: 'row',
  },
  carbooking_toone: {
    top: hp('9%'),
    width: wp('40%'),
    height: hp('7%'),
    justifyContent: 'center',
    alignItems: 'center',
    borderTopWidth: 0.5,
    borderTopColor: '#DADADA',
  },
  carbooking_totwo: {
    top: hp('9%'),
    width: wp('40%'),
    height: hp('7%'),
    justifyContent: 'center',
    alignItems: 'center',
    borderTopWidth: 0.5,
    borderTopColor: '#DADADA',
    borderLeftColor: '#DADADA',
    borderLeftWidth: 0.5,
  },
  carbooking_totext: {
    fontSize: hp('2.3%'),
    fontWeight: '500',
    color: '#777777',
  },
  carbooking_totexttwo: {
    fontSize: hp('2.3%'),
    fontWeight: '500',
    color: '#FF5722',
  },
  //----------------------------otp verification ---------------------------------
  otp_voto: {
    width: wp('12%'),
    height: hp('6%'),
    backgroundColor: '#F3F3F3',
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    left: hp('2%'),
  },
  otp_container: {
    flex: 1,
    backgroundColor: 'white',
  },
  otp_viewtwo: {
    alignItems: 'center',
  },
  otp_twotext: {
    top: hp('10%'),
    fontSize: hp('2.5%'),
    fontWeight: '500',
  },
  otp_textinput: {
    borderWidth: 1.5,
    width: wp('90%'),
    height: hp('6.5%'),
    top: hp('13%'),
    borderColor: '#DADADA',
    borderRadius: 10,
    fontSize: hp('2.9%'),
    fontWeight: '900',
    paddingLeft: hp('2%'),
    paddingTop: hp('1.3%'),
  },
  otp_receive: {
    fontSize: hp('2%'),
    top: hp('17%'),
    color: '#909090',
    fontWeight: '500',
  },
  otp_resend: {
    color: '#FF5722',
  },
  otp_last: {
    width: wp('100%'),
    // top: hp('60%'),
    alignItems: 'center',
    position:'absolute',
    bottom:hp('2%')

  },
  otp_confirm: {
    borderWidth: 1.5,
    width: wp('90%'),
    height: hp('6.5%'),
    // top: hp('13%'),
    borderColor: '#FA5722',
    borderRadius: 10,
    backgroundColor: '#FF5722',
    justifyContent: 'center',
    alignItems: 'center',
  },
  otp_lasttext: {
    fontSize: hp('2.2%'),
    fontWeight: '500',
    color: 'white',
  },
  otp_centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 22,
  },
  otp_modalView: {
    margin: 20,
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 35,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  otp_openButton: {
    backgroundColor: '#F194FF',
    borderRadius: 20,
    padding: 10,
    elevation: 2,
  },
  otp_textStyle: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  otp_modalText: {
    marginBottom: 15,
    textAlign: 'center',
  },
  otp_text:{
    fontSize:hp('2.5%'),
    fontWeight:'700',
  },
 
  //------------------------------summary component-------------------------------------------
  summary_container: {
    flex: 1,
    backgroundColor: 'white',
  },
  summary_scroll: {
    left: hp('0.2%'),
  },
  summary_viewfour: {
    height: hp('44%'),
    width: wp('90%'),
    top: hp('1%'),
    borderRadius: 10,
    borderColor: '#EAEAEA',
  },
  summary: {
    borderWidth: 2,
    width: wp('90%'),
    borderRadius: 10,
    borderColor: '#EAEAEA',
    left: hp('2%'),
    marginTop: hp('5%'),
  },
  summary_fiveone: {
    flexDirection: 'row',
    left: hp('2%'),
    borderBottomWidth: 0.5,
    width: wp('80%'),
    height: hp('9%'),
    borderBottomColor: '#DADADA',
  },

  summary_renter: {
    flexDirection: 'row',
    left: hp('2%'),
  },
  summary_fiveonetextone: {
    fontSize: hp('1.8%'),
    color: '#7B7B7B',
    fontWeight: 'bold',
    top: hp('2%'),
    width: wp('45%')
  },
  summary_terms: {
    borderWidth: 2,
    width: wp('90%'),
    borderRadius: 10,
    borderColor: '#EAEAEA',
    left: hp('2%'),
    marginTop: hp('2.5%'),
    flexDirection: 'row',
    height: hp('6%'),
  },
  summary_termstext: {
    paddingTop: hp('1.5%'),
    fontSize: hp('2.11%'),
    fontWeight: '500',
    left: hp('2%'),
    width: wp('81%')
  },
  summary_termsicon: {
    fontSize: hp('3.2%'),
    paddingTop: hp('1%'),
    color: 'gray'
  },
  summary_price: {
    borderWidth: 2,
    width: wp('90%'),
    borderRadius: 10,
    borderColor: '#EAEAEA',
    left: hp('2%'),
    marginTop: hp('2.5%'),
    flexDirection: 'column',
    height: hp('23%'),
  },
  summary_pricebreakup: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    height: hp('6%'),
    width: wp('80%'),
    left: hp('2%'),
    borderBottomColor: '#DADADA'
  },
  summary_priceone: {
    flexDirection: 'row',
    height: hp('4%'),
    width: wp('80%'),
  },
  summary_pricetwo: {
    borderBottomColor: '#DADADA',
    borderBottomWidth: 1,
    height: hp('6%'),
    width: wp('80%'),
    flexDirection: 'row',
  },
  summary_termstextone: {
    paddingTop: hp('1.5%'),
    fontSize: hp('2.11%'),
    fontWeight: '500',
    width: wp('77%')
  },
  summary_rupee: {
    fontSize: hp('2%'),
  },
  summary_pricetextone: {
    paddingTop: hp('1.5%'),
    fontSize: hp('2.11%'),
    fontWeight: '500',
    width: wp('65%')
  },
  summary_pricerent: {
    left: hp('2%'),
  },
  summary_option: {
    width: wp('90%'),
    backgroundColor: '#FF5722',
    height: hp('7%'),
    borderRadius: 10,
    justifyContent: 'center',
    left: hp('2%'),
    textAlign: 'center',
    bottom: hp('2%')
  },
  summary_lasttext: {
    fontSize: hp('2.2%'),
    color: 'white',
    textAlign: 'center',
    fontWeight: '500',
  },
  summary_terms_to: {
    flexDirection: 'row'
  },
  summary_modal_viewthree: {
    flexDirection: 'row',
  },
  summary_modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  summary_modalContent: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    elevation: 5,
    width: '80%',
  },
  summary_modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  summary_closeButton: {
    marginTop: 20,
    alignSelf: 'flex-end',
  },
  summary_closeButtonText: {
    fontSize: 16,
    color: 'blue',
  },
  summary_accept_text: {
    fontSize: hp('2.2%'),
    top: hp('1.5%'),
    fontWeight: '500',
  },
  ////////////---------------transactions options-------------------/////////////////////////////////
  trans_container: {
    flex: 1,
    backgroundColor: 'white',
  },
  trans_pp: {
    fontSize: hp('2.2%'),
    fontWeight: '500',
    top: hp('5%'),
    left: hp('2%')
  },
  trans_vttouch: {
    borderWidth: 2,
    top: hp('7%'),
    flexDirection: 'row',
    height: hp('9%'),
    width: wp('90%'),
    left: hp('2%'),
    borderRadius: 10,
    borderColor: '#DADADA',
    alignItems: 'center'
  },
  trans_visa: {
    fontSize: hp('5%'),
    color: '#000E44',
    borderWidth: 1,
    left: hp('1%'),
    borderRadius: 10,
    borderColor: '#DADADA',
    height: hp('6%'),
    width: hp('9%'),
    paddingLeft: 10,
    paddingTop: 4,
  },
  trans_hdfc: {
    fontSize: hp('2%'),
    fontWeight: '500',
    left: hp('2%'),
    width: wp('63%')
  },
  trans_radio: {
    color: '#FF5722',
    fontSize: hp('3%'),
  },
  trans_viewthree: {
    top: hp('4%'),
  },
  trans_viewthreeone: {
    borderColor: '#DADADA',
    borderWidth: 2,
    top: hp('7%'),
    left: hp('2%'),
    width: wp('90%'),
    borderRadius: 10,
    height: hp('37%')
  },
  trans_vthreetouch: {
    top: hp('0%'),
    flexDirection: 'row',
    height: hp('9%'),
    alignItems: 'center',
  },
  trans_break: {
    left: hp('2%'),
    width: wp('80%'),
    borderBottomWidth: 1,
    top: hp('0%'),
    borderBottomColor: '#DADADA',
  },
  trans_paypal: {
    fontSize: hp('5%'),
    color: '#095F93',
    borderWidth: 1,
    left: hp('1%'),
    borderRadius: 10,
    borderColor: '#DADADA',
    height: hp('6%'),
    width: hp('9%'),
    paddingLeft: 10,
    paddingTop: 4,
  },
  trans_plus: {
    fontSize: hp('4%'),
    color: '#FF5722',
    borderWidth: 1,
    left: hp('1%'),
    borderRadius: 10,
    borderColor: '#DADADA',
    height: hp('6%'),
    width: hp('9%'),
    paddingLeft: 20,
    paddingTop: 8,
  },
  trans_upi: {
    fontSize: hp('2%'),
    fontWeight: '500',
    left: hp('2%'),
    width: wp('63%'),
    color: '#FF5722'
  },
  trans_viewfour: {
    top: hp('7.5%'),
  },
  trans_last: {
    width: wp('100%'),
    // top: hp('8%'),
    alignItems: 'center',
    position:'absolute',
    bottom:hp('2%'),

  },
  //------------------------------Date and time car details component------------------------------------
  date_container: {
    flex: 1,
    backgroundColor: 'white',
  },
  date_viewtwo: {
    top: hp('5%'),
    width: wp('90%'),
    borderWidth: 2,
    borderColor: '#DADADA',
    borderRadius: 10,
    height: hp('10%'),
    left: hp('2.2%'),
    flexDirection: 'row',
    alignItems: 'center',
    zIndex:-1,
  },
  date_viewtwotext: {
    fontSize: hp('2.3%'),
    fontWeight: 'bold',
    left: hp('2%'),
  },
  date_viewtwotexttwo: {
    fontSize: hp('1.8%'),
    color: '#B0B0B0',
    fontWeight: '500',
    left: hp('2%'),
    width: wp('76%')
  },
  date_viewthree: {
    top: hp('7%'),
    left: hp('2.2%'),
    
  },
  date_starting_tp: {
    flexDirection: 'row',
    width: wp('43%'),
    height: hp('7%'),
    borderWidth: 1.5,
    borderColor: '#DADADA',
    alignItems: 'center',
    borderRadius: 10,
    top: hp('2%'),
    
  },
  // date_ending_tp:{
  //   flexDirection: 'row',
  //   width: wp('43%'),
  //   height: hp('7%'),
  //   borderWidth: 1.5,
  //   borderColor: '#DADADA',
  //   alignItems: 'center',
  //   borderRadius: 10,
  //   top: hp('2%'),
  //   right:hp('10%')
    
  // },
  date_start_date_view: {
    fontSize: hp('2%'),
    color: '#B0B0B0',
    fontWeight: '500',
    zIndex:-1,
  },
  date_calender_icon: {
    fontSize: hp('3%'),
    color: '#404040',
    left: hp('2%'),
    
  },
  date_downarrow_icon: {
    fontSize: hp('3%'),
    color: '#676767',
    left: hp('6%')
  },
  date_date_text: {
    fontSize: hp('2%'),
    color: '#0F0F0F',
    left: hp('3%'),
    fontWeight: '500'
  },
  date_viewthreeone: {
    flexDirection: 'row',
   
  },
  date_viewthreetwo: {
    left: hp('2%'),
    zIndex:1,
    position:'relative'
  },
  date_viewfour: {
    top: hp('11%'),
    left: hp('2.2%'),
    zIndex:-1,
    width:wp('100%')
  },
  date_viewfive: {
    top: hp('15%'),
    left: hp('2.2%'),
    zIndex:-1,
  },
  date_delivery_to: {
    width: wp('90%'),
    borderWidth: 1.5,
    borderColor: '#DADADA',
    borderRadius: 10,
    height: hp('7%'),
    flexDirection: 'row',
    alignItems: 'center',
    top: hp('2%'),
    
  },
  date_map_icon: {
    fontSize: hp('3.3%'),
    left: hp('1%'),
   
  },
  date_address: {
    fontSize: hp('1.85%'),
    left: hp('1%'),
    fontWeight: '500',
    zIndex:-1,
  },
  date_viewsix: {
    top: hp('19%'),
    left: hp('2.2%'),
    zIndex:-1,
  },
  date_viewseven: {
    // top: hp('34%'),
    left: hp('2.2%'),
    zIndex:-1,
    position:'absolute',
    bottom:hp('4%'),
  },
  date_button: {
    width: wp('90%'),
    borderWidth: 1.5,
    borderColor: '#DADADA',
    borderRadius: 10,
    height: hp('7%'),
    flexDirection: 'row',
    alignItems: 'center',
    top: hp('2.3%'),
    justifyContent: 'center',
    backgroundColor: '#FF5722',
  },
  date_button_text: {
    color: 'white',
    fontSize: hp('2.3%'),
    fontWeight: '500'
  },
  date_start_centeredView: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  date_start_modalView: {
    width: wp('41%'),
    height: hp('26%'),
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    left: hp('3%'),
    top: hp('12%'),
  },
  date_start_optionItem: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  date_end_modalView: {
    width: wp('41%'),
    height: hp('26%'),
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    left: hp('26%'),
    top: hp('12%'),
  },
  date_calender_to:{
    width:wp('70%'),
    backgroundColor:'black',
    height:hp('47%'),
    objectFit:'contain',
    position:'absolute',
    zIndex:1,
    top:hp('5%'),   
  },
  date_end_calender_to:{
    width:wp('70%'),
    backgroundColor:'black',
    height:hp('47%'),
    objectFit:'contain',
    position:'absolute',
    zIndex:1,
    alignSelf:'center',
    top:hp('5%')
  },

  //--------------------------completed component----------------------------//

  completed_viewthree: {
    borderTopWidth: 2,
    width: wp('20%'),
    borderTopColor: '#FF5722',
    top: hp('6%'),
    left: hp('19.5%'),
  },
  completed_viewtto: {
    fontSize: hp('2.2%'),
    // color: '#FF5722',
    fontWeight: '500',
    width: wp('39%'),
    left: hp('2%'),
    // color: '#585858',
  },
  completed_viewtt:{
    fontSize: hp('2.2%'),
    color: '#FF5722',
    fontWeight: '500',
    width: wp('36%'),
  },
  completed_viewfour:{
    top:hp('30%'),
    alignItems:'center'    
  },
  completed_viewfourtext:{
    fontSize: hp('2.2%'),
    fontWeight: '500',
  },

  //-----------------------------------cancelled component----------------------------------------//
  cancelled_viewthree:{
    borderTopWidth: 2,
    width: wp('20%'),
    borderTopColor: '#FF5722',
    top: hp('6%'),
    left: hp('37%'),
  },
  cancelled_viewtt:{
    fontSize: hp('2.2%'),
    color: '#FF5722',
    fontWeight: '500',
    width: wp('36%'),
  }

 
});

