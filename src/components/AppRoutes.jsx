import React from "react";
import { Routes, Route, BrowserRouter } from "react-router-dom";
import Home from "../pages/Home";
import Analytics from "../pages/Analytics";
import Crm from "../pages/Crm";
import Layout from "./Layout";
import Error from "../pages/Error";
import ScrollTop from "./ScrollTop";
import SignIn from "./../pages/Authentication/SignIn";
import SignUp from "./../pages/Authentication/SignUp";
import Projects from "../pages/Projects";
import Blog from "../pages/Blog";
import Nft from "../pages/Nft";
import Nft_Item_Details from "../pages/Nft_Item_Details";
import Nft_Collection from "../pages/Nft_Collection";
import Job from "../pages/Job";
import Job_Candidate_Lists from "../pages/Job_Candidate_Lists";
import Pages_Pricing from "../pages/Pages_Pricing";
import Nft_Creators from "../pages/Nft_Creators";
import Pages_Profile from "../pages/Pages_Profile";
import Pages_Profile_Settings from "../pages/Pages_Profile_Settings";
import Crypto from "../pages/Crypto";
import Crypto_Buy_Sell from "../pages/Crypto_Buy_Sell";
import Pages_Search_Results from "../pages/Pages_Search_Results";

const AppRoutes = () => {
  return (
    <>
      <BrowserRouter>
        <ScrollTop />
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/crm" element={<Crm />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/nft" element={<Nft />} />
            <Route path="/nft-item-details" element={<Nft_Item_Details />} />
            <Route path="/nft-collection" element={<Nft_Collection />} />
            <Route path="/job" element={<Job />} />
            <Route path="/job-candidate-lists" element={<Job_Candidate_Lists />} />
            <Route path="/pages-pricing" element={<Pages_Pricing />} />
            <Route path="/nft-creators" element={<Nft_Creators />} />
            <Route path="/pages-profile" element={<Pages_Profile />} />
            <Route path="/pages-profile-settings" element={<Pages_Profile_Settings />} />
            <Route path="/crypto" element={<Crypto />} />
            <Route path="/crypto-buy-sell" element={<Crypto_Buy_Sell />} />
            <Route path="/pages-search-results" element={<Pages_Search_Results />} />
          </Route>
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/*" element={<Error />} />
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default AppRoutes;


