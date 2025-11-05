import './Service.css'
import React from 'react'

function Service(){
    return(
        <div className="Service-wrapper section">
             <small className="section-Heading">Facilites</small>
        <h2 className="section-Title">Our Best <span>Servies</span></h2>

        <div className="service-cards">
            <div className="service-card">
                <i class="ri-hotel-line"></i>
                <h3>Basic Faclities</h3>
                <p>- Reception / Front Desk</p>
                <p>- Room Services</p>
                <p>- House Keeping</p>
                <p>- Wife & Parking</p>
            </div>
            <div className="service-card">
                <i class="ri-hotel-bed-line"></i>
                <h3>Room Aminities</h3>
                <p>- Comfortable Bedding</p>
                <p>- Bed Room and Pool</p>
                <p>- TV and AC</p>
                <p>- Bar</p>
            </div>
            <div className="service-card">
                <i class="ri-goblet-line"></i>
                <h3>Dining Option</h3>
                <p>- Restaurant Cafe</p>
                <p>- Bar & Lounge</p>
                <p>- Cafe & Canteen</p>
                <p>- Room Service</p>
            </div>
            <div className="service-card">
                <i class="ri-restaurant-line"></i>
                <h3>Special Feature</h3>
                <p>- Custom Rooms</p>
                <p>- Cricket Ground</p>
                <p>- Gym</p>
                <p>- Room Service</p>
            </div>
        </div>
        </div>
    )
}
export default Service