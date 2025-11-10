import { ImageSourcePropType } from "react-native";

export interface ActivityType {
  name: string;
  date: string;
  price: string;
  image: ImageSourcePropType;
  cardId: number;
}

export interface DataType {
  cardId: number;
  name: string;
  number: string;
  exp: string;
  cvv: string;
  type: string;
  image: ImageSourcePropType;
  backgroundColor: string;
  //   activity: ActivityType[];
}

const data: DataType[] = [
  {
    cardId: 1,
    name: "Rakha Wibowo",
    number: "1234 5678 9101 1121",
    exp: "12/29",
    cvv: "123",
    type: "mastercard",
    image: require("@/assets/images/profile-picture.png"),
    backgroundColor: "#6d85a4",
  },
  {
    cardId: 2,
    name: "Rakha Wibowo",
    number: "1234 5678 9101 1121",
    exp: "12/29",
    cvv: "123",
    type: "visa",
    image: require("@/assets/images/profile-picture.png"),

    backgroundColor: "#86b4ee",
  },
  {
    cardId: 3,
    name: "Rakha Wibowo",
    number: "1234 5678 9101 1121",
    exp: "12/29",
    cvv: "123",
    type: "visa",
    image: require("@/assets/images/profile-picture.png"),

    backgroundColor: "#795de7",
  },
];

export { data };
