import React from "react";
import ReactDOM from "react-dom/client"

/**
 * Header
 * - Logo
 * - Nav Items
 * Body
 * - Search
 * - RestaurantContainer
 *   - RestauranCard
 * Footer
 * - Copyright
 * - Links
 * - Address
 * - Contact
 */


const Header = ()=>{
    return (
        <div className="header">
            <div className="logo-contaier">
                <img className="header-logo" src="https://static.vecteezy.com/system/resources/thumbnails/005/513/590/small/catering-quality-food-design-premium-logo-vector.jpg" alt="img" />
            </div>
            <div className="nav-items">
                <ul>
                    <li>Home</li>
                    <li>About Us</li>
                    <li>Contact Us</li>
                    <li>Cart</li>
                </ul>
            </div>
        </div>
    );
};

const RestauranCard = ()=>{
    return (
        <div className="res-card">
            <img className="res-logo" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/RX_THUMBNAIL/IMAGES/VENDOR/2025/12/10/62d51989-676e-4ab8-923d-fc35d25e72e8_1155538.JPG" />
            <div className="res-info">
                <h3>Meghna Foods</h3>
                <h4>Biryani, North Indian</h4>
                <h4>4.4 stars</h4>
            </div>
        </div>
    )
}
const Body = ()=>{
    return (
        <div className="body">
            <div className="search">Search</div>
            <div className="res-container">
                 <RestauranCard/>
                 <RestauranCard/>
                 <RestauranCard/>
                 <RestauranCard/>
                 <RestauranCard/>
                 <RestauranCard/>
                 <RestauranCard/>
                 <RestauranCard/>
                 <RestauranCard/>
                 <RestauranCard/>
                 <RestauranCard/>
                 <RestauranCard/>
                 <RestauranCard/>
            </div>
        </div>
    )
}
const AppLayout = ()=>{
    return (
        <div className="app">
            <Header/>
            <Body/>
        </div>
    )
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<AppLayout/>);