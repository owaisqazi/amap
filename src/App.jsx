import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import Contact from "./Pages/Contact/Contact";
import Press from "./Pages/Press/Press";
import Faq from "./Pages/Faq/Faq";
import { useEffect } from "react";
import About from "./Pages/About/About";
import Membership from "./Pages/Membership/Membership";
import Form from "./Pages/Form/Form";
import { Toaster } from 'react-hot-toast';
import Mailing from "./Pages/Mailing/Mailing";
import Success from "./Pages/Paypal/Success";
import Errors from "./Pages/Paypal/Error";
// import Nonprofitmembership from "./Pages/Nonprofitmembership/Nonprofitmembership";
import Events from "./Pages/Events/Events";
import MissionStatement from "./Pages/MissionStatement/MissionStatement";
import GoalsObjectives from "./Pages/GoalsObjectives/GoalsObjectives";
import GeneralOverview from "./Pages/GeneralOverview/GeneralOverview";
import {
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query'
import Home from "./Pages/Home/Home";
import HelpingHands from "./Pages/HelpingHands/HelpingHands";
// import Culture from "./Pages/Culture/Culture";
import Educational from "./Pages/Educational/Educational";
import DynamicPage from "./Pages/DynamicPage/DynamicPage";
import Login from "./Pages/Auth/Login";
import Profile from "./Pages/Profile/Profile";
import Signup from "./Pages/Auth/Signup";
// import DynamicPageNew from "./Pages/DynamicPage/DynamicPageNew";
const queryClient = new QueryClient()


function App() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <>
         <QueryClientProvider client={queryClient}>

     <Toaster
        position="top-right"
        reverseOrder={false}
      /> 
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/contact" element={<Contact />}></Route>
          <Route path="/press" element={<Press />}></Route>
          <Route path="/faq" element={<Faq />}></Route>
          <Route path="/about" element={<About />}></Route>
          <Route path="/press" element={<Press />}></Route>
          <Route path="/helping-hands" element={<HelpingHands />}></Route>
          {/* <Route path="/culture" element={<Culture />}></Route> */}
          <Route path="/educational" element={<Educational />}></Route>
          <Route path="/events" element={<Events />}></Route>
          <Route path="/profile" element={<Profile />}></Route>
          <Route path="/mission-statement" element={<MissionStatement />}></Route>
          <Route path="/general-overview" element={<GeneralOverview />}></Route>
          <Route path="/goals-objectives" element={<GoalsObjectives />}></Route>
          <Route path="/membership" element={<Membership />}></Route>
          {/* <Route path="/non-profit-membership" element={<Nonprofitmembership />}></Route> */}
          <Route path="/form" element={<Form />}></Route> 
          <Route path="/mailing" element={<Mailing />}></Route>
          <Route path="/subscribtion/success/:id" element={<Success />}></Route>
          <Route path="/subscribtion/error/:id" element={<Errors />}></Route>
          <Route path="/mailing" element={<Mailing />}></Route>
          {/* <Route path="/:id" element={<DynamicPageNew />} /> */}
          <Route path="/:name" element={<DynamicPage />} />
          <Route path="/signin" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          {/* {children} */}
        </Routes>
      </BrowserRouter>
      </QueryClientProvider>
    </>
  );
}

export default App;
