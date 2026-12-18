$(document).ready(function() {

    // Variables used for ticket booking
    var selectedCategory = "all";
    var eventName = "";
    var ticketPrice = 0;
    var quantity = 1;
    var discount = false;

    // 1. Category filter and live search
    function filterEvents() {
        var searchText = $("#search").val().toLowerCase();
        var totalEvents = 0;

        $(".event-item").each(function() {
            var category = $(this).data("category");
            var words = ($(this).data("search") + " " + $(this).text()).toLowerCase();

            if ((selectedCategory == "all" || category == selectedCategory) && words.indexOf(searchText) >= 0) {
                $(this).fadeIn(200);
                totalEvents++;
            } else {
                $(this).fadeOut(150);
            }
        });

        $("#eventCount").text(totalEvents);

        if (totalEvents == 0) {
            $("#noResults").fadeIn(200);
        } else {
            $("#noResults").hide();
        }
    }

    $(".filter-btn").click(function() {
        $(".filter-btn").removeClass("active");
        $(this).addClass("active");

        selectedCategory = $(this).data("filter");
        filterEvents();
    });

    $("#search").keyup(function() {
        filterEvents();
    });

    $("#clearSearch").click(function() {
        $("#search").val("");
        selectedCategory = "all";
        $(".filter-btn").removeClass("active");
        $('.filter-btn[data-filter="all"]').addClass("active");
        filterEvents();
    });

    // 2. Show and hide event details
    $(".details-btn").click(function() {
        var detailsBox = $(this).parent().parent().find(".details");

        detailsBox.slideToggle(250);

        if ($(this).text() == "View Details") {
            $(this).text("Hide Details");
        } else {
            $(this).text("View Details");
        }
    });

    // Update ticket price and total amount
    function updateTotal() {
        var subtotal = ticketPrice * quantity;
        var discountAmount = 0;

        if (discount == true) {
            discountAmount = subtotal * 20 / 100;
        }

        $("#quantity").text(quantity);
        $("#summaryQty").text(quantity);
        $("#unitPrice").text("Rs. " + ticketPrice);
        $("#subtotal").text("Rs. " + subtotal);
        $("#discount").text("− Rs. " + discountAmount);
        $("#total").text("Rs. " + (subtotal - discountAmount));
    }

    // 3. Book Now button selects the event
    $(".book-btn").click(function() {
        eventName = $(this).data("name");
        ticketPrice = Number($(this).data("price"));
        quantity = 1;
        discount = false;

        $("#selectedEvent").text(eventName);
        $("#selectedHint").text("Ticket price: Rs. " + ticketPrice);
        $("#summaryEvent").text(eventName);
        $("#summaryPrice").text("Rs. " + ticketPrice + " per ticket");
        $("#promoCode").val("");
        $("#promoMessage").text("");
        $("#confirmation").hide();

        updateTotal();

        $("html, body").animate({
            scrollTop: $("#booking").offset().top - 60
        }, 500);
    });

    // 4. Increase and decrease ticket quantity
    $("#plus").click(function() {
        quantity++;
        updateTotal();
    });

    $("#minus").click(function() {
        if (quantity > 1) {
            quantity--;
            updateTotal();
        }
    });

    // 5. Apply promo code
    $("#applyPromo").click(function() {
        var code = $("#promoCode").val().toUpperCase();

        if (code == "APTECH20") {
            discount = true;
            $("#promoMessage").text("Success! 20% discount applied.");
            $("#promoMessage").css("color", "green");
        } else {
            discount = false;
            $("#promoMessage").text("Invalid promo code. Please try again.");
            $("#promoMessage").css("color", "red");
        }

        updateTotal();
    });

    // 6. Check booking form and show confirmation
    $("#confirmBooking").click(function() {
        var name = $("#customerName").val();
        var email = $("#customerEmail").val();
        var emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,}$/i;

        if (eventName == "") {
            alert("Please select an event first.");
        } else if (name == "") {
            alert("Please enter your name.");
        } else if (!emailPattern.test(email)) {
            alert("Please enter a valid email address.");
        } else {
            $("#confirmationText").text("Thank you " + name + ". Your " + quantity + " ticket(s) for " + eventName + " have been recorded.");
            $("#confirmation").slideDown(300);
        }
    });

    // 7. FAQ accordion - only one answer opens at a time
    $(".faq-question").click(function() {
        var answer = $(this).next(".faq-answer");

        $(".faq-answer").not(answer).slideUp(200);
        $(".faq-question span").text("+");

        if (answer.is(":visible")) {
            answer.slideUp(200);
            $(this).find("span").text("+");
        } else {
            answer.slideDown(200);
            $(this).find("span").text("-");
        }
    });

    updateTotal();
});
