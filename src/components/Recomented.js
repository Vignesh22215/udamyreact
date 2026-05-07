import images1 from "../img/images.jpg"
import images2 from "../img/images1.jpg"
import images3 from "../img/images.png"
import images4 from "../img/download9.jpg"

function Recomented() {
    return (
        <div class="recomented">
            <h1 class="recomented_title">recomented for you</h1>
            <p>pick the best fit </p>
            <div class="recomented_container">

                <div class="course_card">
                    <img src={images1} alt="" />
                    <h3>2023 python data </h3>
                    <p>visualition metarclass</p>
                    <p>col steale</p>
                    <p>4.5 ⭐⭐⭐⭐</p>
                    <p>$499 <del>$999</del></p>

                </div>

                <div class="course_card">
                    <img src={images2} alt="" />
                    <h3>web development </h3>
                    <p>bootcamp 2023|advance</p>
                    <p>col steale</p>
                    <p>4.9 ⭐⭐⭐⭐⭐</p>
                    <p>$499 <del>$999</del></p>

                </div>

                <div class="course_card">
                    <img src={images3} alt="" />
                    <h3>SQL development</h3>
                    <p>update in 2014 | latest</p>
                    <p>col steale</p>
                    <p>4.2 ⭐⭐⭐⭐</p>
                    <p>$499 <del>$999</del></p>

                </div>

                <div class="course_card">
                    <img src={images1} alt="" />
                    <h3>coding vs programming</h3>
                    <p>select the path</p>
                    <p>col steale</p>
                    <p>3.4 ⭐⭐⭐</p>
                    <p>$499 <del>$999</del></p>

                </div>

            </div>

        </div>
    )
}

export default Recomented