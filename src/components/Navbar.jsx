import './../App.css'
import nav_style from "./Navbar.module.css"

export default function Navbar() {
    return (
        <nav 
            style={{
                fontSize: "1.2em",
                textAlign: "left",
                backgroundColor: "var(--primary-color)", 
                boxShadow: "100px 100px 100px rgba(0,0,0,0.05)",
                position: "sticky",
                paddingBottom: "1em",
                paddingTop: "1em", 
                top: 0, left: 0,
                width: "100dvw",
                
            }}
        >
            <a href="#home" style={nav_style}>Home</a>
            <a href="#about" style={nav_style}>About</a>
            <a href="#activity" style={nav_style}>Activity</a>
            <a href="#projects" style={nav_style}>Projects</a>
            <a href="#resources" style={nav_style}>Resources</a>
            <a href="#contact" style={nav_style}>Contact</a>
        </nav>
    );
}