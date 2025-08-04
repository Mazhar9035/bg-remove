// import {
//   BrowserRouter as Router,
//   Routes,
//   Route,
//   useLocation,
// } from "react-router-dom";
// import Header from "./components/Header/Header";
// import Login from "./Components/Login/Login";
// import Home from "./components/Home/Home";
// import Signup from "./Components/Login/Signup";
// import Remove from "./Components/Remove/Remove";
// import Contact from "./Components/Contact/Contact";
// import About from "./Components/About/About";

// // const Layout = ({ children }) => {
// //   const location = useLocation();

// //   // ✅ Always show header
// //   const showHeader = true;

// //   return (
// //     <>
// //       {showHeader && (
// //         <>
// //           <Header />
// //           <Home />
// //         </>
// //       )}
// //       {children}
// //     </>
// //   );
// // };

// const Layout = ({ children }) => {
//   const location = useLocation();
//   const showHeader = true;
//   const isHomePage = location.pathname === "/";

//   return (
//     <>
//       {showHeader && <Header />}
//       {isHomePage && <Home />}
//       {children}
//     </>
//   );
// };

// function App() {
//   return (
//     <Router>
//       <Layout>
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/login" element={<Login />} />
//           <Route path="/signup" element={<Signup />} />
//           <Route path="/remove" element={<Remove />} />
//           <Route path="/contact" element={<Contact />} />
//           <Route path="/about" element={<About />} />
//         </Routes>
//       </Layout>
//     </Router>
//   );
// }

// export default App;

import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import Header from "./components/Header/Header";
import Login from "./Components/Login/Login";
import Home from "./Components/Home/Home";
import Signup from "./Components/Login/Signup";
import Remove from "./Components/Remove/Remove";
import Contact from "./Components/Contact/Contact";
import About from "./Components/About/About";

const Layout = ({ children }) => {
  const location = useLocation();
  const showHeader = true;
  const isHomePage = location.pathname === "/";

  return (
    <>
      {showHeader && <Header />}
      {isHomePage && <Home />}
      {children}
    </>
  );
};

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/remove" element={<Remove />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </Layout>
  );
}

export default App;
