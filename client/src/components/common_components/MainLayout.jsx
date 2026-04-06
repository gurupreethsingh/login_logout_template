import React, { useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import Header from "../header_components/Header";
import Footer from "../footer_components/Footer";
import Breadcrumb from "./Breadcrumb";
import ScrollToTopButton from "./ScrollToTopButton";

import Homepage, { homepageHero } from "../../pages/common_pages/Homepage";
import PageNotFound, {
  pageNotFoundHero,
} from "../../pages/common_pages/PageNotFound";

import Contact, { contactHero } from "../../pages/contact_pages/Contact";
import AboutUs, { aboutUsHero } from "../../pages/common_pages/AboutUs";
import PrivacyPolicy, {
  privacyPolicyHero,
} from "../../pages/common_pages/PrivacyPolicy";
import Solutions, { solutionsHero } from "../../pages/common_pages/Solutions";
import AIML, { aimlHero } from "../../pages/common_pages/AIML";
import Technology, {
  technologyHero,
} from "../../pages/common_pages/Technology";
import ERP, { erpHero } from "../../pages/common_pages/ERP";
import CyberSecurity, {
  cyberSecurityHero,
} from "../../pages/common_pages/CyberSecurity";
import UIUXDesign, {
  uiuxDesignHero,
} from "../../pages/common_pages/UIUXDesign";
import DigitalTransformation, {
  digitalTransformationHero,
} from "../../pages/common_pages/DigitalTransformation";

import Login, { loginHero } from "../../pages/user_pages/Login";
import Register, { registerHero } from "../../pages/user_pages/Register";
import ForgotPassword, {
  forgotPasswordHero,
} from "../../pages/user_pages/ForgotPassword";

import UserDashboard, {
  userDashboardHero,
} from "../../pages/user_pages/UserDashboard";
import Profile, { profileHero } from "../../pages/user_pages/Profile";
import UpdateProfile, {
  updateProfileHero,
} from "../../pages/user_pages/UpdateProfile";

import AllUsers, { allUsersHero } from "../../pages/super_admin_pages/AllUsers";
import UpdateRole, {
  updateRoleHero,
} from "../../pages/super_admin_pages/UpdateRole";
import SuperAdminDashboard, {
  superAdminDashboardHero,
} from "../../pages/super_admin_pages/SuperAdminDashboard";

import EmployeeDashboard, {
  employeeDashboardHero,
} from "../../pages/employee_pages/EmployeeDashboard";

import AllSubscriptions, {
  allSubscriptionsHero,
} from "../subscription_components/AllSubscriptions";

const TITLE_MAP = {
  "/": "Homepage",
  "/home": "Homepage",
  "/homepage": "Homepage",

  "/contact": "Contact",
  "/about": "AboutUs",
  "/about-us": "AboutUs",
  "/solutions": "Solutions",
  "/ai-ml": "AI & ML",
  "/technology": "Technology",
  "/erp": "ERP",
  "/cyber-security": "Cyber Security",
  "/ui-ux-design": "UI UX Design",
  "/digital-transformation": "Digital Transformation",
  "/privacy-policy": "PrivacyPolicy",

  "/login": "Login",
  "/sign-in": "Login",
  "/register": "Register",
  "/forgot-password": "ForgotPassword",

  "/user-dashboard": "UserDashboard",
  "/profile": "Profile",
  "/update-profile": "UpdateProfile",

  "/all-users": "AllUsers",
  "/update-role": "UpdateRole",
  "/super-admin-dashboard": "SuperAdminDashboard",
  "/employee-dashboard": "EmployeeDashboard",

  "/all-subscriptions": "AllSubscriptions",

  "/page-not-found": "404",
  "/404": "404",
};

function isBlank(s) {
  return s == null || String(s).trim() === "";
}

function LayoutInner() {
  const location = useLocation();

  useEffect(() => {
    const pageTitle = TITLE_MAP[location.pathname];
    document.title = pageTitle ? `Ecoders - ${pageTitle}` : "Ecoders";
  }, [location.pathname]);

  let heroConfig = {
    heroTitle: "",
    heroSubtitle: "",
    showHero: true,
    heroBg: "",
  };

  const HERO_BY_PATH = {
    "/": homepageHero,
    "/home": homepageHero,
    "/homepage": homepageHero,

    "/contact": contactHero,
    "/about": aboutUsHero,
    "/about-us": aboutUsHero,
    "/solutions": solutionsHero,
    "/ai-ml": aimlHero,
    "/technology": technologyHero,
    "/erp": erpHero,
    "/cyber-security": cyberSecurityHero,
    "/ui-ux-design": uiuxDesignHero,
    "/digital-transformation": digitalTransformationHero,
    "/privacy-policy": privacyPolicyHero,

    "/login": loginHero,
    "/sign-in": loginHero,
    "/register": registerHero,
    "/forgot-password": forgotPasswordHero,

    "/user-dashboard": userDashboardHero,
    "/profile": profileHero,
    "/update-profile": updateProfileHero,

    "/all-users": allUsersHero,
    "/update-role": updateRoleHero,
    "/super-admin-dashboard": superAdminDashboardHero,
    "/employee-dashboard": employeeDashboardHero,

    "/all-subscriptions": allSubscriptionsHero,

    "/page-not-found": pageNotFoundHero,
    "/404": pageNotFoundHero,
  };

  if (HERO_BY_PATH[location.pathname]) {
    heroConfig = HERO_BY_PATH[location.pathname];
  }

  const knownPaths = Object.keys(HERO_BY_PATH);
  if (!knownPaths.includes(location.pathname)) {
    heroConfig = pageNotFoundHero;
  }

  const showHeroText = !(
    isBlank(heroConfig?.heroTitle) && isBlank(heroConfig?.heroSubtitle)
  );

  return (
    <>
      <Header
        currentPath={location.pathname}
        isLoggedIn={false}
        {...heroConfig}
        showHeroText={showHeroText}
      />

      <Breadcrumb />

      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/home" element={<Homepage />} />
        <Route path="/homepage" element={<Homepage />} />

        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/about-us" element={<AboutUs />} />

        <Route path="/solutions" element={<Solutions />} />
        <Route path="/ai-ml" element={<AIML />} />
        <Route path="/technology" element={<Technology />} />
        <Route path="/erp" element={<ERP />} />
        <Route path="/cyber-security" element={<CyberSecurity />} />
        <Route path="/ui-ux-design" element={<UIUXDesign />} />
        <Route
          path="/digital-transformation"
          element={<DigitalTransformation />}
        />

        <Route path="/privacy-policy" element={<PrivacyPolicy />} />

        <Route path="/login" element={<Login />} />
        <Route path="/sign-in" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        <Route path="/user-dashboard" element={<UserDashboard />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/update-profile" element={<UpdateProfile />} />

        <Route path="/all-users" element={<AllUsers />} />
        <Route path="/update-role" element={<UpdateRole />} />
        <Route
          path="/super-admin-dashboard"
          element={<SuperAdminDashboard />}
        />
        <Route path="/employee-dashboard" element={<EmployeeDashboard />} />
        <Route path="/all-subscriptions" element={<AllSubscriptions />} />

        <Route path="/page-not-found" element={<PageNotFound />} />
        <Route path="/404" element={<PageNotFound />} />
        <Route path="*" element={<PageNotFound />} />
      </Routes>

      <Footer />
      <ScrollToTopButton />
    </>
  );
}

export default function MainLayout() {
  return (
    <Router>
      <LayoutInner />
    </Router>
  );
}
