export default function Navbar() {
    return (
        <nav 
            style={{
                backgroundColor: "#da2a4a", 
                padding: "1em", 
                top: 0, left: 0,
                width: "100dvw"
            }}
        >
            <a href="#home" style={{margin: "0 10px", color: "white", font: "bold"}}>Home</a>
            <a href="#about" style={{margin: "0 10px", color: "white", font: "bold"}}>About</a>
            <a href="#activity" style={{margin: "0 10px", color: "white", font: "bold"}}>Activity</a>
            <a href="#projects" style={{margin: "0 10px", color: "white", font: "bold"}}>Projects</a>
            <a href="#contact" style={{margin: "0 10px", color: "white", font: "bold"}}>Contact</a>
        </nav>
    );
}