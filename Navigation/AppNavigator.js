import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import DatePickerScreen from "../Screens/DatePickerScreen";
import DropdownScreen from "../Screens/DropdownScreen";
import SearchBarScreen from "../Screens/SearchBarScreen";
import LoaderScreen from "../Screens/LoaderScreen";
import ToastScreen from "../Screens/ToastScreen";
import CardScreen from "../Screens/CardScreen";
import ThemeScreen from "../Screens/ThemeScreen";
import HomeScreen from "../Screens/HomeScreen";
import OTPInputScreen from "../Components/OTP_InputComponent";
import ModalScreen from "../Components/ModalComponent";
import AccordionScreen from "../Components/AccordionComponent";
import ImagePickerScreen from "../Components/ImagePickerComponent";
import BottomSheetScreen from "../Components/BottomSheetComponent";
import RatingScreen from "../Components/RatingComponent";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerTitleAlign: "center" }}>
      <Stack.Screen name="HomeScreen" component={HomeScreen} options={{headerShown:false}}/>
      <Stack.Screen name="DatePicker" component={DatePickerScreen} />
      <Stack.Screen name="Dropdown" component={DropdownScreen} options={{ headerTitle: "Drop Down Screen" }}/>
      <Stack.Screen name="SearchBar" component={SearchBarScreen} options={{ headerTitle: "Search Bar" }}/>
      <Stack.Screen name="Loader" component={LoaderScreen} />
      <Stack.Screen name="Toast" component={ToastScreen} />
      <Stack.Screen name="Card" component={CardScreen} />
      <Stack.Screen name="Theme" component={ThemeScreen} />
      <Stack.Screen name="OTPInputScreen" component={OTPInputScreen} options={{ headerTitle: "OTP Screen" }}/>
      <Stack.Screen name="ModalScreen" component={ModalScreen} options={{ headerTitle: "Modal Pop Up" }}/>
      <Stack.Screen name="AccordionScreen" component={AccordionScreen} options={{headerTitle: "Accordian Screen"}}/>
      <Stack.Screen name="ImagePickerScreen" component={ImagePickerScreen} options={{headerTitle: "Image Picker Screen"}}/>
      <Stack.Screen name="BottomSheetScreen" component={BottomSheetScreen} options={{headerTitle: "Bottom Sheet Preview"}}/>
      <Stack.Screen name="RatingScreen" component={RatingScreen} options={{headerTitle: "Rating Screen"}}/>


    </Stack.Navigator>
  );
}
