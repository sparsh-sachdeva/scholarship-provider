import {Link} from "react-router-dom";
import { useState } from "react";
import Hero from "../components/home/hero.jsx";
import Navbar from "../components/home/navbar.jsx";
import Footer from "../components/home/Footer.jsx";
import FeaturedScholarship from "../components/home/scholarshipFeatured.jsx";
import LatestScholarship from "../components/home/scholarshipsLatest.jsx";
import SearchBar from "../components/searchBar.jsx";
import ChooseUs from "../components/home/whyChooseUs.jsx";
import HOWWEWORK from "../components/home/howWeWork.jsx";

function Home2() {
    return(
        <div className="bg-gray-100 min-h-screen">
            <main>
                <Navbar />
                <Hero />
                <SearchBar />
                <FeaturedScholarship />
                <HOWWEWORK />
                <LatestScholarship />
                <ChooseUs />
            </main>
            <footer className="border-t border-slate-200 py-10">
                <Footer />
            </footer>
        </div>
    );
}

export default Home2;