let theme = document.getElementById("theme");

if (localStorage.getItem("mode") == "dark") {
    document.body.classList.add("dark");
}

if (theme) {

    theme.addEventListener("click", function() {

        document.body.classList.toggle("dark");

        if (document.body.classList.contains("dark")) {
            localStorage.setItem("mode", "dark");
            theme.textContent = "Light Mode";
        }
        else {
            localStorage.setItem("mode", "light");
            theme.textContent = "Dark Mode";
        }

    });

    if (document.body.classList.contains("dark")) {
        theme.textContent = "Light Mode";
    }

}

let contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        let name = document.getElementById("name").value.trim();
        let email = document.getElementById("email").value.trim();
        let subject = document.getElementById("subject").value.trim();
        let message = document.getElementById("message").value.trim();

        let contactMsg = document.getElementById("contactMsg");

        if (name.length < 2 || email == "" || subject == "" || message == "") {

            contactMsg.textContent = "Please complete all fields correctly.";
            contactMsg.style.color = "red";

        } else {

            contactMsg.textContent = "Your message has been submitted successfully!";
            contactMsg.style.color = "green";

            contactForm.reset();

        }

    });

}





let bookForm = document.getElementById("bookForm");

if (bookForm) {

    bookForm.addEventListener("submit", function(event) {

        event.preventDefault();

        let name = document.getElementById("bname").value.trim();
        let email = document.getElementById("bemail").value.trim();
        let phone = document.getElementById("phone").value.trim();
        let place = document.getElementById("place").value;
        let people = document.getElementById("people").value;
        let date = document.getElementById("date").value;

        let bookMsg = document.getElementById("bookMsg");

        if (name.length < 2 || email == "" || phone == "" || place == "" || people < 1 || date == "") {

            bookMsg.textContent = "Please complete all booking fields.";
            bookMsg.style.color = "red";

        } 
        else {
            let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

            let booking = {
                name: name,
                email: email,
                phone: phone,
                place: place,
                people: people,
                date: date
            };

            bookings.push(booking);

            localStorage.setItem("bookings", JSON.stringify(bookings));

            bookMsg.textContent = "Your booking enquiry has been saved successfully!";
            bookMsg.style.color = "green";

            bookForm.reset();

            showBookings();

        }

    });

}


function showBookings() {

    let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

    let list = document.getElementById("bookings");

    if (list) {

        list.innerHTML = "";
        bookings.forEach(function(booking, index) {

            let item = document.createElement("p");

            item.textContent = booking.name + " - " + booking.place + " - " + booking.date;

            let remove = document.createElement("button");

            remove.textContent = "Remove";
            remove.className = "btn btn-danger";

            remove.addEventListener("click", function() {

                bookings.splice(index, 1);

                localStorage.setItem("bookings", JSON.stringify(bookings));

                showBookings();

            });

            item.appendChild(remove);

            list.appendChild(item);

        });

    }

}

showBookings();


let search = document.getElementById("search");
let category = document.getElementById("category");

function filterPlaces() {

    let places = document.getElementById("places");

    if (places) {

        let text = search ? search.value.toLowerCase() : "";
        let type = category ? category.value.toLowerCase() : "all";

        let cards = places.querySelectorAll("article");

        cards.forEach(function(card) {

            let information = card.textContent.toLowerCase();

            let show = information.includes(text);

            if (type != "all") {

                let heading = card.querySelector("h3").textContent.toLowerCase();

                show = show && heading.includes(type);

            }

            card.parentElement.style.display = show ? "" : "none";

        });

    }

}

if (search) {
    search.addEventListener("input", filterPlaces);
}

if (category) {
    category.addEventListener("change", filterPlaces);
}





let date = document.getElementById("date");

if (date) {

    let today = new Date();

    let year = today.getFullYear();
    let month = String(today.getMonth() + 1).padStart(2, "0");
    let day = String(today.getDate()).padStart(2, "0");

    date.min = year + "-" + month + "-" + day;

}
