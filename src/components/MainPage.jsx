import Navbar from './Navbar'
import { useState } from 'react'

export default function MainPage({  }) {
    return (
        <div>
            <Navbar />
            <div style={{ display: "inline-block" }}>
                <section id="home" className="section">
                    <div style={{textAlign: "left"}}>
                        <h2>Home</h2>
                    </div><div>
                        Welcome to the home page. 
                    </div>
                </section><section id="about" className="section">
                    <div style={{textAlign: "left"}}>
                        <h2>About</h2>
                    </div><div>
                        About RPC
                    </div>
                </section><section id="activity" className="section">
                    <div style={{textAlign: "left"}}>
                        <h2>Club Activity</h2>
                    </div><div>
                        Club events and collaborations.
                    </div>
                </section><section id="projects" className="section">
                    <div style={{textAlign: "left"}}>
                        <h2>Our Projects</h2>
                    </div><div>
                        Ongoing projects that we're up to. 
                    </div>
                </section><section id="contact" className="section">
                    <div style={{textAlign: "left"}}>
                        <h2>Contact Us</h2>
                    </div><div>
                        Here are our social media platforms.
                    </div>
                </section>
            </div>
        </div>
    );
}