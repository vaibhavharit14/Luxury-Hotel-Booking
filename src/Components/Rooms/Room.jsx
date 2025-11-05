import React from "react";
import './Room.css'

function Room(){
    return(
        <div className="section">
               <small className="section-Heading">Luxury Suites</small>
        <h2 className="section-Title">Our Best <span>Rooms</span></h2>
        <div className="cards">
            <div className="card-container">
                <div className="card">
                    <div className="Card-front Card-front1">
                        <button>Junior Suite</button>
                    </div>
                    <div className="card-back">
                        <div className="price">
                            <p>$120/N</p>
                        </div>
                        <div className="card-content">
                            <h3>Junior Suite</h3>
                            <p>- Daily Cleaning</p>
                            <p>- Home Service</p>
                            <p>- Housekeeping</p>
                            <p>- Wifi & Parking</p>
                        </div>
                        <div className="BookNow">
                            <button>Book Now</button>
                            <i className="ri-arrow-right-line"></i>
                        </div>
                    </div>
                </div>
            </div>
            <div className="card-container">
                <div className="card">
                    <div className="Card-front Card-front2">
                        <button>Twin Room</button>
                    </div>
                    <div className="card-back card-back2">
                        <div className="price">
                            <p>$120/N</p>
                        </div>
                        <div className="card-content">
                            <h3>Junior Suite</h3>
                            <p>- Daily Cleaning</p>
                            <p>- Home Service</p>
                            <p>- Housekeeping</p>
                            <p>- Wifi & Parking</p>
                        </div>
                        <div className="BookNow">
                            <button>Book Now</button>
                            <i className="ri-arrow-right-line"></i>
                        </div>
                    </div>
                </div>
            </div>
            <div className="card-container">
                <div className="card">
                    <div className="Card-front Card-front3">
                        <button>Quard Room</button>
                    </div>
                    <div className="card-back card-back3">
                        <div className="price">
                            <p>$200/N</p>
                        </div>
                        <div className="card-content">
                            <h3>Junior Suite</h3>
                            <p>- Daily Cleaning</p>
                            <p>- Home Service</p>
                            <p>- Housekeeping</p>
                            <p>- Wifi & Parking</p>
                        </div>
                        <div className="BookNow">
                            <button>Book Now</button>
                            <i className="ri-arrow-right-line"></i>
                        </div>
                    </div>
                </div>
            </div>
            <div className="card-container">
                <div className="card">
                    <div className="Card-front Card-front4">
                        <button>Exclusive</button>
                    </div>
                    <div className="card-back card-back4">
                        <div className="price">
                            <p>$250/N</p>
                        </div>
                        <div className="card-content">
                            <h3>Junior Suite</h3>
                            <p>- Daily Cleaning</p>
                            <p>- Home Service</p>
                            <p>- Housekeeping</p>
                            <p>- Wifi & Parking</p>
                        </div>
                        <div className="BookNow">
                            <button>Book Now</button>
                            <i className="ri-arrow-right-line"></i>
                        </div>
                    </div>
                </div>
            </div>
            <div className="card-container">
                <div className="card">
                    <div className="Card-front Card-front5">
                        <button>Personal Room</button>
                    </div>
                    <div className="card-back card-back5">
                        <div className="price">
                            <p>$300/N</p>
                        </div>
                        <div className="card-content">
                            <h3>Junior Suite</h3>
                            <p>- Daily Cleaning</p>
                            <p>- Home Service</p>
                            <p>- Housekeeping</p>
                            <p>- Wifi & Parking</p>
                        </div>
                        <div className="BookNow">
                            <button>Book Now</button>
                            <i className="ri-arrow-right-line"></i>
                        </div>
                    </div>
                </div>
            </div>
            <div className="card-container">
                <div className="card">
                    <div className="Card-front Card-front6">
                        <button>Luxury Suite</button>
                    </div>
                    <div className="card-back card-back6">
                        <div className="price">
                            <p>$500/N</p>
                        </div>
                        <div className="card-content">
                            <h3>Junior Suite</h3>
                            <p>- Daily Cleaning</p>
                            <p>- Home Service</p>
                            <p>- Housekeeping</p>
                            <p>- Wifi & Parking</p>
                        </div>
                        <div className="BookNow">
                            <button>Book Now</button>
                            <i className="ri-arrow-right-line"></i>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        </div>
    )
}
export default Room