function Navbar() {
    return (
        <div className="navbar">
            <div className="navbar__s1">
                <div className="navbar__s1-title">
                    <h1>Udemy</h1>
                </div>
            </div>
            <div className="navbar__s2">
                <i className="fa-solid fa-magnifying-glass" style={{ color: "rgb(1, 5, 12)" }}></i>
                <input type="text" placeholder="search ur questions"></input>
            </div>
            <div class="navbar__s3">
                <p>courses</p>
                <p>my learning</p>
                <i class="fa-solid fa-cart-shopping" style={{ color: " rgb(1, 5, 12)" }}></i>
                <i class="fa-solid fa-bell" style={{ color: " rgb(1, 5, 12)" }}></i>
                <i class="fa-solid fa-user" style={{ color: " rgb(1, 5, 12)" }}></i>
            </div>
        </div>
    )
}

export default Navbar