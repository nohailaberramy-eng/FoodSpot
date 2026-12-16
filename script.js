
(() => {
  "use strict";

  // ==========================================
  // 1. RESTAURANTS DATA
  // ==========================================

  const restaurants = [
    {
      id: 1,
      name: "Luna Rossa",
      cuisine: "Italian",
      rating: "4.9",
      reviews: 286,
      location: "Quartier Gauthier, Casablanca",
      image:
        "https://images.unsplash.com/photo-1516100882582-96c3a05fe590?auto=format&fit=crop&w=1000&q=85",
      description:
        "A warm neighborhood trattoria celebrating handmade pasta, peak-season produce, and the generous spirit of Italian dining. Chef Matteo Rossi brings family recipes to life with a thoughtful modern touch.",
      hours: "Mon–Sun · 11:30 AM–10:30 PM",
      openingHours: {
        0: [["11:30", "22:30"]],
        1: [["11:30", "22:30"]],
        2: [["11:30", "22:30"]],
        3: [["11:30", "22:30"]],
        4: [["11:30", "22:30"]],
        5: [["11:30", "22:30"]],
        6: [["11:30", "22:30"]],
      },
      dishes: [
        {
          name: "Truffle Tagliatelle",
          description: "Hand-cut pasta, black truffle, aged parmesan",
          price: "220 DH",
        },
        {
          name: "Burrata Pugliese",
          description: "Heirloom tomatoes, basil oil, sea salt",
          price: "135 DH",
        },
        {
          name: "Tiramisu della Casa",
          description: "Mascarpone, espresso, dark cocoa",
          price: "85 DH",
        },
      ],
    },
    {
      id: 2,
      name: "Dar Zellij",
      cuisine: "Moroccan",
      rating: "4.8",
      reviews: 286,
      location: "Médina, Marrakech",
      image:
        "https://images.unsplash.com/photo-1532117472055-4d0734b51f31?auto=format&fit=crop&w=1000&q=85",
      description:
        "Fragrant spices, slow-cooked tagines, and gracious hospitality come together in a vibrant dining room inspired by the riads of Marrakech.",
      hours: "Tue–Sun · 12:00 PM–11:00 PM",
      openingHours: {
        0: [["12:00", "23:00"]],
        2: [["12:00", "23:00"]],
        3: [["12:00", "23:00"]],
        4: [["12:00", "23:00"]],
        5: [["12:00", "23:00"]],
        6: [["12:00", "23:00"]],
      },
      dishes: [
        {
          name: "Lamb Tagine",
          description: "Apricot, almond, saffron couscous",
          price: "240 DH",
        },
        {
          name: "Zaalouk",
          description: "Smoky eggplant, tomato, fresh herbs",
          price: "75 DH",
        },
        {
          name: "Orange Blossom Cake",
          description: "Citrus, pistachio, honey",
          price: "80 DH",
        },
      ],
    },
    {
      id: 3,
      name: "Mizu",
      cuisine: "Asian",
      rating: "4.9",
      reviews: 286,
      location: "Agdal, Rabat",
      image:
        "https://images.unsplash.com/photo-1595579547936-c3a0e6c171fc?auto=format&fit=crop&w=1000&q=85",
      description:
        "A refined, contemporary exploration of East Asian flavors, balancing precise technique with soulful, shareable dishes.",
      hours: "Mon–Sat · 5:00 PM–11:30 PM",
      openingHours: {
        1: [["17:00", "23:30"]],
        2: [["17:00", "23:30"]],
        3: [["17:00", "23:30"]],
        4: [["17:00", "23:30"]],
        5: [["17:00", "23:30"]],
        6: [["17:00", "23:30"]],
      },
      dishes: [
        {
          name: "Miso Black Cod",
          description: "Ginger dashi, baby bok choy",
          price: "260 DH",
        },
        {
          name: "Crispy Prawn",
          description: "Chili glaze, toasted sesame",
          price: "170 DH",
        },
        {
          name: "Matcha Cloud",
          description: "White chocolate, yuzu, green tea",
          price: "95 DH",
        },
      ],
    },
    {
      id: 4,
      name: "Salt & Tide",
      cuisine: "Seafood",
      rating: "4.7",
      reviews: 286,
      location: "Corniche Aïn Diab, Casablanca",
      image:
        "https://images.unsplash.com/photo-1578935149228-66b184c83e69?auto=format&fit=crop&w=1000&q=85",
      description:
        "Sustainably sourced seafood and bright coastal flavors served in an airy space overlooking Casablanca’s Atlantic coast.",
      hours: "Daily · 11:00 AM–10:00 PM",
      openingHours: {
        0: [["11:00", "22:00"]],
        1: [["11:00", "22:00"]],
        2: [["11:00", "22:00"]],
        3: [["11:00", "22:00"]],
        4: [["11:00", "22:00"]],
        5: [["11:00", "22:00"]],
        6: [["11:00", "22:00"]],
      },
      dishes: [
        {
          name: "Market Crudo",
          description: "Citrus, jalapeño, sea herbs",
          price: "160 DH",
        },
        {
          name: "Grilled Octopus",
          description: "White bean, charred lemon, parsley",
          price: "210 DH",
        },
        {
          name: "Atlantic Platter",
          description: "Oysters, prawns, lobster, clams",
          price: "580 DH",
        },
      ],
    },
    {
      id: 5,
      name: "The Green Table",
      cuisine: "Vegetarian",
      rating: "4.8",
      reviews: 286,
      location: "Hivernage, Marrakech",
      image:
        "https://images.unsplash.com/photo-1672636402078-4b957a572e4e?auto=format&fit=crop&w=1000&q=85",
      description:
        "Inventive, plant-forward cooking that highlights local farms and bold global flavors in every season.",
      hours: "Mon–Sun · 10:00 AM–9:30 PM",
      openingHours: {
        0: [["10:00", "21:30"]],
        1: [["10:00", "21:30"]],
        2: [["10:00", "21:30"]],
        3: [["10:00", "21:30"]],
        4: [["10:00", "21:30"]],
        5: [["10:00", "21:30"]],
        6: [["10:00", "21:30"]],
      },
      dishes: [
        {
          name: "Charred Cabbage",
          description: "Hazelnut, apple, mustard leaf",
          price: "125 DH",
        },
        {
          name: "Wild Mushroom Farro",
          description: "Herbs, pecorino, smoked broth",
          price: "165 DH",
        },
        {
          name: "Olive Oil Cake",
          description: "Pear, rosemary, oat cream",
          price: "75 DH",
        },
      ],
    },
    {
      id: 6,
      name: "Ember & Bun",
      cuisine: "Fast Food",
      rating: "4.6",
      reviews: 286,
      location: "Marina d’Agadir, Agadir",
      image:
        "https://images.unsplash.com/photo-1669310097451-826ff0e66b9a?auto=format&fit=crop&w=1000&q=85",
      description:
        "Elevated comfort food cooked over live fire, with house-baked buns, local produce, and playful seasonal shakes.",
      hours: "Daily · 11:30 AM–12:00 AM",
      openingHours: {
        0: [["11:30", "24:00"]],
        1: [["11:30", "24:00"]],
        2: [["11:30", "24:00"]],
        3: [["11:30", "24:00"]],
        4: [["11:30", "24:00"]],
        5: [["11:30", "24:00"]],
        6: [["11:30", "24:00"]],
      },
      dishes: [
        {
          name: "Ember Burger",
          description: "Dry-aged beef, smoked onion, cheddar",
          price: "115 DH",
        },
        {
          name: "Crispy Potatoes",
          description: "Garlic salt, chili aioli",
          price: "45 DH",
        },
        {
          name: "Salted Maple Shake",
          description: "Vanilla, maple, sea salt",
          price: "55 DH",
        },
      ],
    },
  ];

  // ==========================================
  // 2. GLOBAL VARIABLES
  // ==========================================

  const params = new URLSearchParams(window.location.search);

  const reservationStorageKey = "foodspot-reservation";
  const selectedRestaurantStorageKey = "foodspot-selected-restaurant";

  // ==========================================
  // 3. GENERAL FUNCTIONS
  // ==========================================

  function getRestaurant(value) {
    const numericId = Number.parseInt(String(value || ""), 10);

    return (
      restaurants.find((restaurant) => restaurant.id === numericId) ||
      restaurants[0]
    );
  }

  function setText(id, value) {
    const element = document.getElementById(id);

    if (element) {
      element.textContent = value;
    }
  }

  function setImage(id, source, alt) {
    const image = document.getElementById(id);

    if (image) {
      image.src = source;
      image.alt = alt;
    }
  }

  function normalize(value) {
    return String(value || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLocaleLowerCase()
      .trim();
  }

  function readStoredJson(key) {
    try {
      return JSON.parse(window.localStorage.getItem(key) || "null");
    } catch {
      return null;
    }
  }

  function formatDate(value) {
    if (!value) {
      return "";
    }

    const date = new Date(`${value}T00:00:00`);

    if (Number.isNaN(date.getTime())) {
      return value;
    }

    return date.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
    });
  }

  function formatTime(value) {
    if (!value) {
      return "";
    }

    const time = new Date(`2000-01-01T${value}`);

    if (Number.isNaN(time.getTime())) {
      return value;
    }

    return time.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
    });
  }

  function formatGuests(value) {
    const guests = String(value || "2");

    if (guests === "1") {
      return "1 guest";
    }

    if (guests === "6") {
      return "6+ guests";
    }

    return `${guests} guests`;
  }

  // ==========================================
  // 4. DATE AND TIME FUNCTIONS
  // ==========================================

  function getLocalDateString(date = new Date()) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  }

  function getDateFromInput(value) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
      return null;
    }

    const [year, month, day] = value.split("-").map(Number);
    const date = new Date(year, month - 1, day);

    // Reject impossible dates such as 2026-02-31.
    if (
      date.getFullYear() !== year ||
      date.getMonth() !== month - 1 ||
      date.getDate() !== day
    ) {
      return null;
    }

    return date;
  }

  function timeToMinutes(time) {
    const [hours, minutes] = time.split(":").map(Number);

    return hours * 60 + minutes;
  }

  // Generate reservation times according to restaurant hours.
  function generateAvailableTimes(restaurant, dateValue) {
    const date = getDateFromInput(dateValue);

    if (!date) {
      return [];
    }

    const day = date.getDay();
    const intervals = restaurant.openingHours[day] || [];
    const availableTimes = [];

    intervals.forEach(([opening, closing]) => {
      const start = timeToMinutes(opening);
      const end = timeToMinutes(closing);

      for (let minutes = start; minutes < end; minutes += 30) {
        const hours = Math.floor(minutes / 60);
        const remainingMinutes = minutes % 60;

        const time =
          String(hours).padStart(2, "0") +
          ":" +
          String(remainingMinutes).padStart(2, "0");

        availableTimes.push(time);
      }
    });

    return availableTimes;
  }

  // Refresh the time options when the date changes.
  function updateReservationTimes(restaurant, dateInput, timeInput) {
    const selectedDate = dateInput.value;
    const today = getLocalDateString();

    timeInput.replaceChildren();

    if (!selectedDate) {
      timeInput.add(new Option("Select a date first", ""));
      timeInput.disabled = true;
      return [];
    }

    const parsedDate = getDateFromInput(selectedDate);

    if (!parsedDate || selectedDate < today) {
      timeInput.add(new Option("Choose a valid future date", ""));
      timeInput.disabled = true;
      return [];
    }

    let availableTimes = generateAvailableTimes(restaurant, selectedDate);

    // Remove times that have already passed today.
    if (selectedDate === today) {
      const now = new Date();
      const currentMinutes = now.getHours() * 60 + now.getMinutes();

      availableTimes = availableTimes.filter(
        (time) => timeToMinutes(time) > currentMinutes,
      );
    }

    if (availableTimes.length === 0) {
      const isClosed =
        (restaurant.openingHours[parsedDate.getDay()] || []).length === 0;

      timeInput.add(
        new Option(
          isClosed
            ? "Restaurant closed on this day"
            : "No reservation times available",
          "",
        ),
      );

      timeInput.disabled = true;
      return [];
    }

    timeInput.add(new Option("Choose a time", ""));

    availableTimes.forEach((time) => {
      timeInput.add(new Option(time, time));
    });

    timeInput.disabled = false;

    return availableTimes;
  }

  // ==========================================
  // 5. MOBILE NAVIGATION
  // ==========================================

  function initializeMobileMenu() {
    const button = document.getElementById("menu-button");
    const navigation = document.getElementById("main-navigation");

    if (!button || !navigation) {
      return;
    }

    const closeMenu = () => {
      navigation.classList.remove("nav-open");
      navigation.removeAttribute("data-open");

      button.setAttribute("aria-expanded", "false");
      button.setAttribute("aria-label", "Open navigation");
    };

    const openMenu = () => {
      navigation.classList.add("nav-open");
      navigation.setAttribute("data-open", "true");

      button.setAttribute("aria-expanded", "true");
      button.setAttribute("aria-label", "Close navigation");
    };

    button.addEventListener("click", () => {
      if (button.getAttribute("aria-expanded") === "true") {
        closeMenu();
      } else {
        openMenu();
      }
    });

    navigation.addEventListener("click", (event) => {
      if (event.target.closest("a")) {
        closeMenu();
      }
    });

    document.addEventListener("click", (event) => {
      if (!navigation.contains(event.target) && !button.contains(event.target)) {
        closeMenu();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeMenu();
        button.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 760) {
        closeMenu();
      }
    });
  }

  // ==========================================
  // 6. HOME PAGE
  // ==========================================

  function initializeHomePage() {
    const form = document.getElementById("hero-search-form");
    const input = document.getElementById("hero-search-input");

    if (form && input) {
      form.addEventListener("submit", (event) => {
        event.preventDefault();

        const query = input.value.trim();
        const target = new URL("restaurants.html", window.location.href);

        if (query) {
          target.searchParams.set("search", query);
        }

        window.location.assign(target.href);
      });
    }
  }

  // ==========================================
  // 7. RESTAURANTS PAGE
  // ==========================================

  function initializeRestaurantsPage() {
    const results = document.getElementById("restaurant-results");
    const searchInput = document.getElementById("restaurant-search-input");
    const filterContainer = document.getElementById("cuisine-filters");
    const resultCount = document.getElementById("restaurant-result-count");
    const emptyState = document.getElementById("empty-state");
    const clearButton = document.getElementById("clear-search-button");

    if (
      !results ||
      !searchInput ||
      !filterContainer ||
      !resultCount ||
      !emptyState
    ) {
      return;
    }

    const cards = Array.from(results.querySelectorAll(".restaurant-card"));
    const filters = Array.from(filterContainer.querySelectorAll(".filter"));

    const requestedCuisine = params.get("cuisine");

    let activeCuisine =
      filters.find(
        (button) =>
          normalize(button.dataset.cuisine) === normalize(requestedCuisine),
      )?.dataset.cuisine || "All";

    searchInput.value = params.get("search") || "";

    function updateUrl() {
      const nextUrl = new URL(window.location.href);
      const search = searchInput.value.trim();

      if (search) {
        nextUrl.searchParams.set("search", search);
      } else {
        nextUrl.searchParams.delete("search");
      }

      if (activeCuisine !== "All") {
        nextUrl.searchParams.set("cuisine", activeCuisine);
      } else {
        nextUrl.searchParams.delete("cuisine");
      }

      window.history.replaceState({}, "", nextUrl);
    }

    function applyFilters() {
      const query = normalize(searchInput.value);
      let visibleCount = 0;

      cards.forEach((card) => {
        const cardCuisine = card.dataset.cuisine || "";

        const searchableContent = normalize(
          `${card.dataset.name || ""} ${cardCuisine} ${card.dataset.location || ""}`,
        );

        const matchesCuisine =
          activeCuisine === "All" ||
          normalize(cardCuisine) === normalize(activeCuisine);

        const matchesSearch =
          !query || searchableContent.includes(query);

        const visible = matchesCuisine && matchesSearch;

        card.hidden = !visible;

        if (visible) {
          visibleCount += 1;
        }
      });

      filters.forEach((button) => {
        const selected = button.dataset.cuisine === activeCuisine;

        button.classList.toggle("active", selected);
        button.setAttribute("aria-pressed", String(selected));
      });

      resultCount.textContent = String(visibleCount);
      results.hidden = visibleCount === 0;
      emptyState.hidden = visibleCount !== 0;

      updateUrl();
    }

    searchInput.addEventListener("input", applyFilters);

    filterContainer.addEventListener("click", (event) => {
      const button = event.target.closest(".filter");

      if (!button) {
        return;
      }

      activeCuisine = button.dataset.cuisine || "All";

      applyFilters();
    });

    clearButton?.addEventListener("click", () => {
      searchInput.value = "";
      activeCuisine = "All";

      applyFilters();
      searchInput.focus();
    });

    applyFilters();
  }

  // ==========================================
  // 8. RESTAURANT DETAILS PAGE
  // ==========================================

  function createDishElement(dish, index) {
    const article = document.createElement("article");
    article.className = "dish";
    article.dataset.dishIndex = String(index);

    const number = document.createElement("span");
    number.className = "dish-number";
    number.textContent = String(index + 1).padStart(2, "0");

    const copy = document.createElement("span");
    copy.className = "dish-copy";

    const name = document.createElement("strong");
    name.className = "dish-name";
    name.textContent = dish.name;

    const description = document.createElement("small");
    description.className = "dish-description";
    description.textContent = dish.description;

    const price = document.createElement("b");
    price.className = "dish-price";
    price.textContent = dish.price;

    copy.append(name, description);
    article.append(number, copy, price);

    return article;
  }

  function initializeDetailsPage() {
    const detailName = document.getElementById("detail-restaurant-name");

    if (!detailName) {
      return;
    }

    const restaurant = getRestaurant(
      params.get("id") || params.get("restaurant"),
    );

    window.localStorage.setItem(
      selectedRestaurantStorageKey,
      String(restaurant.id),
    );

    document.body.dataset.restaurantId = String(restaurant.id);
    document.title = `${restaurant.name} — FoodSpot`;

    setText("breadcrumb-restaurant-name", restaurant.name);

    setImage(
      "detail-hero-image",
      restaurant.image,
      `${restaurant.name} signature cuisine`,
    );

    setText("detail-cuisine", restaurant.cuisine);
    setText("detail-restaurant-name", restaurant.name);
    setText("detail-rating", restaurant.rating);
    setText("detail-review-count", `(${restaurant.reviews} reviews)`);
    setText("detail-location", restaurant.location);
    setText("detail-welcome", `Welcome to ${restaurant.name}`);
    setText("detail-description", restaurant.description);
    setText("detail-hours", restaurant.hours);
    setText("detail-info-location", restaurant.location);

    setText(
      "booking-panel-description",
      `Book now for an unforgettable dining experience at ${restaurant.name}.`,
    );

    const dishes = document.getElementById("detail-dishes");

    if (dishes) {
      dishes.replaceChildren(
        ...restaurant.dishes.map((dish, index) =>
          createDishElement(dish, index),
        ),
      );
    }

    const reservationUrl = `reservation.html?restaurant=${restaurant.id}`;

    const bookButton = document.getElementById("book-restaurant-button");

    if (bookButton) {
      bookButton.href = reservationUrl;
    }

    document
      .querySelectorAll('.site-header a[href="reservation.html"]')
      .forEach((link) => {
        link.href = reservationUrl;
      });
  }

  // ==========================================
  // 9. RESERVATION PAGE
  // ==========================================

  function initializeReservationPage() {
    const form = document.getElementById("reservation-form");

    if (!form) {
      return;
    }

    const requestedRestaurant =
      params.get("restaurant") ||
      params.get("id") ||
      window.localStorage.getItem(selectedRestaurantStorageKey);

    const restaurant = getRestaurant(requestedRestaurant);

    const restaurantIdInput = document.getElementById(
      "reservation-restaurant-id",
    );

    const backLink = document.getElementById("back-to-restaurant-link");
    const dateInput = document.getElementById("reservation-date");
    const timeInput = document.getElementById("reservation-time");
    const guestsInput = document.getElementById("reservation-guests");

    const nameInput = document.getElementById("customer-name");
    const emailInput = document.getElementById("customer-email");
    const phoneInput = document.getElementById("customer-phone");
    const requestInput = document.getElementById("special-request");

    // Required reservation fields.
    if (!dateInput || !timeInput) {
      console.error(
        "FoodSpot: reservation-date or reservation-time element is missing.",
      );
      return;
    }

    window.localStorage.setItem(
      selectedRestaurantStorageKey,
      String(restaurant.id),
    );

    document.body.dataset.restaurantId = String(restaurant.id);
    document.title = `Book at ${restaurant.name} — FoodSpot`;

    if (restaurantIdInput) {
      restaurantIdInput.value = String(restaurant.id);
    }

    if (backLink) {
      backLink.href = `restaurant-details.html?id=${restaurant.id}`;
    }

    setText("reservation-restaurant-name", restaurant.name);

    setImage(
      "reservation-background-image",
      restaurant.image,
      `${restaurant.name} signature cuisine`,
    );

    // Set the minimum date to today.
    const today = getLocalDateString();

    dateInput.min = today;

    // Restore a valid date from the URL, otherwise use today.
    const requestedDate = params.get("date");
    const parsedRequestedDate = requestedDate
      ? getDateFromInput(requestedDate)
      : null;

    if (
      parsedRequestedDate &&
      requestedDate >= today
    ) {
      dateInput.value = requestedDate;
    } else {
      dateInput.value = today;
    }

    // Restore guests from URL.
    if (params.get("guests") && guestsInput) {
      guestsInput.value = params.get("guests");
    }

    // Generate available time options.
    const availableTimes = updateReservationTimes(
      restaurant,
      dateInput,
      timeInput,
    );

    // Restore the requested time only if it is still available.
    const requestedTime = params.get("time");

    if (requestedTime && availableTimes.includes(requestedTime)) {
      timeInput.value = requestedTime;
    }

    // Update available times whenever the date changes.
    dateInput.addEventListener("change", () => {
      updateReservationTimes(restaurant, dateInput, timeInput);
    });

    // Validate and save the reservation.
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      const currentToday = getLocalDateString();
      const selectedDate = dateInput.value;
      const selectedTime = timeInput.value;

      const validDate = getDateFromInput(selectedDate);

      if (!validDate || selectedDate < currentToday) {
        alert("Please choose a valid reservation date.");
        dateInput.focus();
        return;
      }

      // Recheck availability at submission time.
      const currentAvailableTimes = updateReservationTimes(
        restaurant,
        dateInput,
        timeInput,
      );

      if (!currentAvailableTimes.includes(selectedTime)) {
        alert("Please choose an available reservation time.");
        timeInput.focus();
        return;
      }

      const reservation = {
        restaurantId: restaurant.id,
        customerName: nameInput?.value.trim() || "",
        email: emailInput?.value.trim() || "",
        phone: phoneInput?.value.trim() || "",
        request: requestInput?.value.trim() || "",
        date: selectedDate,
        time: selectedTime,
        guests: guestsInput?.value || "2",
      };

      // Save reservation locally.
      window.localStorage.setItem(
        reservationStorageKey,
        JSON.stringify(reservation),
      );

      // Redirect to confirmation page.
      const confirmationUrl = new URL(
        "confirmation.html",
        window.location.href,
      );

      confirmationUrl.searchParams.set(
        "restaurant",
        String(reservation.restaurantId),
      );

      confirmationUrl.searchParams.set("date", reservation.date);
      confirmationUrl.searchParams.set("time", reservation.time);
      confirmationUrl.searchParams.set("guests", reservation.guests);

      confirmationUrl.searchParams.set(
        "customerName",
        reservation.customerName,
      );

      window.location.assign(confirmationUrl.href);
    });
  }

  // ==========================================
  // 10. CONFIRMATION PAGE
  // ==========================================

  function initializeConfirmationPage() {
    const heading = document.getElementById("confirmation-heading");

    if (!heading) {
      return;
    }

    const storedReservation = readStoredJson(reservationStorageKey) || {};

    const restaurant = getRestaurant(
      params.get("restaurant") || storedReservation.restaurantId,
    );

    const customerName =
      params.get("customerName") ||
      storedReservation.customerName ||
      "";

    const firstName =
      customerName.trim().split(/\s+/)[0] || "friend";

    // No fake fallback dates or times.
    const date = params.get("date") || storedReservation.date || "";
    const time = params.get("time") || storedReservation.time || "";

    const guests =
      params.get("guests") || storedReservation.guests || "2";

    document.body.dataset.restaurantId = String(restaurant.id);

    setText("confirmation-first-name", firstName);

    setImage(
      "confirmation-restaurant-image",
      restaurant.image,
      restaurant.name,
    );

    setText("confirmation-restaurant-name", restaurant.name);
    setText("confirmation-restaurant-location", restaurant.location);
    setText("confirmation-date", formatDate(date));
    setText("confirmation-time", formatTime(time));
    setText("confirmation-guests", formatGuests(guests));
  }

  // ==========================================
  // 11. INITIALIZATION
  // ==========================================

  function initialize() {
    initializeMobileMenu();
    initializeHomePage();
    initializeRestaurantsPage();
    initializeDetailsPage();
    initializeReservationPage();
    initializeConfirmationPage();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize);
  } else {
    initialize();
  }

  // Expose restaurant data for other scripts if needed.
  window.FoodSpot = Object.freeze({
    restaurants,
  });
})();
