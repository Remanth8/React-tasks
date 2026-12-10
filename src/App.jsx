// import MyUseStateEx from "./MyState/Mystate";
// import LikeCard from './LikeCard/LikeCard'

// export default function App() {
//   return (
//     <div>
//       <MyUseStateEx />
//       <LikeCard />
//     </div>
//   );
// }


import LikeCard from "./LikeCard/LikeCard";

export default function App() {
  return (
    <div className="page">
      <LikeCard
        username="Jai_Shree_Ram"
        profileImage="https://i.pinimg.com/736x/99/88/f3/9988f396bf10743ac6f94d4a5d543280.jpg"
        postImage="https://i.pinimg.com/1200x/70/66/dc/7066dc836dfe86127485a9afbf686b0e.jpg"
        caption="One name, endless peace – Ram 🕉️"
      />
    </div>
  );
}