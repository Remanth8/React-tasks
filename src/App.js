// import React from 'react'
// import ReactDOM from 'react-dom/client'
// import Navbar from "./FoodieComponents/Navbar";
// import Banner from "./FoodieComponents/Banner";
// import Categories from "./FoodieComponents/Categories";
// import FoodCard from "./FoodieComponents/FoodCard";
// import Offers from "./FoodieComponents/Offers";
// import Footer from "./FoodieComponents/Footer";
// import "./App.css";

// let popularDishes = [
//   {
//     id: 1,
//     name: "Margherita Pizza",
//     price: 249,
//     rating: 4.6,
//     image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&q=80",
//   },
//   {
//     id: 2,
//     name: "Double Cheese Burger",
//     price: 179,
//     rating: 4.4,
//     image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80",
//   },
//   {
//     id: 3,
//     name: "Hyderabadi Chicken Biryani",
//     price: 299,
//     rating: 4.8,
//     image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&q=80",
//   },
//   {
//     id: 4,
//     name: "Chocolate Glazed Donuts",
//     price: 129,
//     rating: 4.5,
//     image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=600&q=80",
//   },
// ];

// function App() {
//   return (
//     <div className="app">
//       <Navbar />
//       <Banner />
//       <Categories />

//       <section className="popular" id="menu">
//         <h2 className="section-title">Popular Near You</h2>
//         <p className="section-sub">Hot, fresh and loved by our customers</p>
//         <div className="popular-grid">
//           {popularDishes.map((dish) => (
//             <FoodCard key={dish.id} {...dish} />
//           ))}
//         </div>
//       </section>

//       <Offers />
//       <Footer />
//     </div>
//   );
// }

// export default App;


// import React, { Component } from 'react'
// import PropsEx from './CardsComponents/PropsEx'

// export default class App extends Component {
//   render() {
//     return (
//       <div className="mv-page">
//         <div className="mv-row">
//           <PropsEx rank={1} url="assets\julali.png"  name="Julayi" rating={4.8}  />
//           <PropsEx rank={2} url="assets\kgf.png"     name="KGF 2"                    rating={4.2}  />
//           <PropsEx rank={3} url="assets\pokiri.png"  name="Pokiri"                 rating={4.0}  />
//           <PropsEx rank={4} url="assets\scene.png" name="Scene"                rating={4.5}  />
//           <PropsEx rank={5} url="assets\the.png" name="The Paradise"              rating={4.1}  />
//           <PropsEx rank={6} url="assets\peddi.png"    name="Peddi"                rating={4.3}  />
//           <PropsEx rank={7} url="assets\puspha2.png"    name="Pushpa2"              rating={4.6}  />
//           <PropsEx rank={8} url="assets\rana.png"    name="Ranabaali"              rating={4.4}  />
//         </div>
//       </div>
//     )
//   }
// }

//STATE.................
import React, { Component } from 'react'
import StateEx from './CountComponents/stateEx'

export default class App extends Component {
  render() {
    return (
      <div className="ct-page">
        <StateEx />
      </div>
    )
  }
}