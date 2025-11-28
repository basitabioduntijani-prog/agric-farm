import maizeImg from "../assets/crop-maize.jpg";
import tomatoesImg from "../assets/crop-tomatoes.jpg";
import riceImg from "../assets/crop-rice.jpg";

const crops = [
  {
    id: 1,
    name: "Maize",
    season: "Rainy",
    yield: "2 tons",
    img: maizeImg,
  },
  {
    id: 2,
    name: "Tomatoes",
    season: "Dry",
    yield: "1.5 tons",
    img: tomatoesImg,
  },
  {
    id: 3,
    name: "Rice",
    season: "Rainy",
    yield: "3 tons",
    img: riceImg,
  },
];

export default crops;
