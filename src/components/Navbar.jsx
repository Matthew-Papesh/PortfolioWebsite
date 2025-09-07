export default function Navbar() {
    return (
        <nav 
            style={{
                backgroundColor: "darkgrey", 
                padding: "10px", 
                top: 0, left: 0,
                width: "100%",
                display: "flex"
            }}
        >
            <a href="#Authors" style={{margin: "0 10px", color: "black", font: "bold"}}>Authors</a>
            <a href="#About" style={{margin: "0 10px", color: "black", font: "bold"}}>About</a>
            <a href="#Documentation" style={{margin: "0 10px", color: "black", font: "bold"}}>Documentation</a>
        </nav>
    );
}