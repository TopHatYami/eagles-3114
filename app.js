const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const weekdayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const menuButton = document.querySelector("#menuButton");
const siteNav = document.querySelector("#siteNav");
const eventsGrid = document.querySelector("#eventsGrid");
const calendarToolbar = document.querySelector("#calendarToolbar");
const calendarDetail = document.querySelector("#calendarDetail");
const calendarShell = document.querySelector(".calendar-shell");
const calendarContent = document.querySelector("#calendarContent");
const calendarFilter = document.querySelector("#calendarFilter");
const calendarToggle = document.querySelector("#calendarToggle");
const featuredEvents = document.querySelector("#featuredEvents");
const rentalForm = document.querySelector("#rentalForm");
const formStatus = document.querySelector("#formStatus");
const year = document.querySelector("#year");
const mobileCalendarQuery = window.matchMedia("(max-width: 580px)");

const calendarState = {
  months: new Map(),
  activeMonthKey: "",
  selectedDateKey: "",
  activeFilter: "all",
  isExpanded: !mobileCalendarQuery.matches,
};

function createDateKey(date) {
  return date.toISOString().slice(0, 10);
}

function createEventDate(yearValue, monthValue, dayValue) {
  return new Date(yearValue, monthValue, dayValue, 12);
}

function createMonthKey(yearValue, monthValue) {
  return `${yearValue}-${String(monthValue + 1).padStart(2, "0")}`;
}

function getNthWeekdayOfMonth(yearValue, monthValue, weekday, occurrence) {
  const firstOfMonth = new Date(yearValue, monthValue, 1);
  const offset = (weekday - firstOfMonth.getDay() + 7) % 7;
  return 1 + offset + (occurrence - 1) * 7;
}

function getLastWeekdayOfMonth(yearValue, monthValue, weekday) {
  const lastOfMonth = new Date(yearValue, monthValue + 1, 0);
  const offset = (lastOfMonth.getDay() - weekday + 7) % 7;
  return lastOfMonth.getDate() - offset;
}

function createRecurringEvents(yearValue, monthValue) {
  const firstFriday = getNthWeekdayOfMonth(yearValue, monthValue, 5, 1);
  const secondFriday = getNthWeekdayOfMonth(yearValue, monthValue, 5, 2);
  const thirdFriday = getNthWeekdayOfMonth(yearValue, monthValue, 5, 3);
  const fourthFriday = getNthWeekdayOfMonth(yearValue, monthValue, 5, 4);
  const possibleFifthFriday = getNthWeekdayOfMonth(yearValue, monthValue, 5, 5);
  const firstWednesday = getNthWeekdayOfMonth(yearValue, monthValue, 3, 1);
  const secondWednesday = getNthWeekdayOfMonth(yearValue, monthValue, 3, 2);
  const thirdWednesday = getNthWeekdayOfMonth(yearValue, monthValue, 3, 3);
  const fourthWednesday = getNthWeekdayOfMonth(yearValue, monthValue, 3, 4);
  const possibleFifthWednesday = getNthWeekdayOfMonth(yearValue, monthValue, 3, 5);
  const firstSaturday = getNthWeekdayOfMonth(yearValue, monthValue, 6, 1);
  const randomKaraokeSaturday =
    getNthWeekdayOfMonth(yearValue, monthValue, 6, ((monthValue % 3) + 2));
  const daysInMonth = new Date(yearValue, monthValue + 1, 0).getDate();

  const fridayDays = [
    firstFriday,
    secondFriday,
    thirdFriday,
    fourthFriday,
    possibleFifthFriday,
  ].filter((dayValue) => dayValue <= daysInMonth);

  const wednesdayDays = [
    firstWednesday,
    secondWednesday,
    thirdWednesday,
    fourthWednesday,
    possibleFifthWednesday,
  ].filter((dayValue) => dayValue <= daysInMonth);

  return [
    {
      date: createEventDate(
        yearValue,
        monthValue,
        getNthWeekdayOfMonth(yearValue, monthValue, 2, 2)
      ),
      title: "Aerie Meeting",
      time: "8:00 PM",
      description:
        "Regular Aerie meeting held on the second Tuesday of the month.",
      featured: false,
      category: "meetings",
    },
    {
      date: createEventDate(
        yearValue,
        monthValue,
        getLastWeekdayOfMonth(yearValue, monthValue, 2)
      ),
      title: "Aerie Meeting",
      time: "8:00 PM",
      description:
        "Regular Aerie meeting held on the last Tuesday of the month.",
      featured: false,
      category: "meetings",
    },
    {
      date: createEventDate(
        yearValue,
        monthValue,
        getNthWeekdayOfMonth(yearValue, monthValue, 2, 3)
      ),
      title: "Joint Meeting",
      time: "7:00 PM",
      description:
        "Joint meeting held on the third Tuesday of the month.",
      featured: false,
      category: "meetings",
    },
    {
      date: createEventDate(
        yearValue,
        monthValue,
        getNthWeekdayOfMonth(yearValue, monthValue, 4, 1)
      ),
      title: "Auxiliary Meeting",
      time: "7:00 PM",
      description:
        "Auxiliary meeting held on the first Thursday of the month.",
      featured: false,
      category: "meetings",
    },
    {
      date: createEventDate(
        yearValue,
        monthValue,
        getNthWeekdayOfMonth(yearValue, monthValue, 4, 3)
      ),
      title: "Auxiliary Meeting",
      time: "7:00 PM",
      description:
        "Auxiliary meeting held on the third Thursday of the month.",
      featured: false,
      category: "meetings",
    },
    {
      date: createEventDate(yearValue, monthValue, firstSaturday),
      title: "Charity Bingo",
      time: "7:00 PM",
      description:
        "Bingo night held on the first Saturday of the month in support of local causes.",
      featured: true,
      category: "games",
    },
    {
      date: createEventDate(yearValue, monthValue, randomKaraokeSaturday),
      title: "Karaoke Night",
      time: "8:00 PM",
      description:
        "A rotating Saturday karaoke night for members, guests, and brave volunteers.",
      featured: false,
      category: "social",
    },
    ...fridayDays.map((dayValue, index) => ({
      date: createEventDate(yearValue, monthValue, dayValue),
      title: "Chip Tournament",
      time: "6:30 PM",
      description:
        "Weekly Friday chip tournament with regular players and drop-ins welcome.",
      featured: index === 0,
      category: "games",
    })),
    {
      date: createEventDate(yearValue, monthValue, thirdFriday),
      title: "Foodie Friday",
      time: "6:00 PM",
      description:
        "An occasional Friday social with food, conversation, and community at the Aerie.",
      featured: true,
      category: "social",
    },
    ...wednesdayDays.map((dayValue) => ({
      date: createEventDate(yearValue, monthValue, dayValue),
      title: "Pool League Night",
      time: "5:30 PM",
      description:
        "Regular Wednesday pool league play for members and returning players.",
      featured: false,
      category: "games",
    })),
  ];
}

function buildSeededMonths() {
  const now = new Date();
  const months = new Map();

  for (let offset = 0; offset < 3; offset += 1) {
    const monthDate = new Date(now.getFullYear(), now.getMonth() + offset, 1);
    const yearValue = monthDate.getFullYear();
    const monthValue = monthDate.getMonth();

    const month = {
      id: createMonthKey(yearValue, monthValue),
      label: `${monthNames[monthValue]} ${yearValue}`,
      year: yearValue,
      month: monthValue,
      events: createRecurringEvents(yearValue, monthValue).sort(
        (left, right) => left.date - right.date
      ),
    };

    months.set(month.id, month);
  }

  return months;
}

function createEmptyMonth(yearValue, monthValue) {
  return {
    id: createMonthKey(yearValue, monthValue),
    label: `${monthNames[monthValue]} ${yearValue}`,
    year: yearValue,
    month: monthValue,
    events: [],
  };
}

function getMonthData(yearValue, monthValue) {
  const monthKey = createMonthKey(yearValue, monthValue);

  if (!calendarState.months.has(monthKey)) {
    calendarState.months.set(monthKey, createEmptyMonth(yearValue, monthValue));
  }

  return calendarState.months.get(monthKey);
}

function getActiveMonth() {
  return calendarState.months.get(calendarState.activeMonthKey);
}

function getFilteredEvents(events) {
  if (calendarState.activeFilter === "all") {
    return events;
  }

  return events.filter((event) => event.category === calendarState.activeFilter);
}

function getSelectedEventsForMonth(month) {
  return getFilteredEvents(month.events).filter(
    (event) => createDateKey(event.date) === calendarState.selectedDateKey
  );
}

function syncSelectedDate(month) {
  if (!month) return;

  const filteredEvents = getFilteredEvents(month.events);
  const selectedEvents = filteredEvents.filter(
    (event) => createDateKey(event.date) === calendarState.selectedDateKey
  );

  if (selectedEvents.length) return;

  calendarState.selectedDateKey = filteredEvents[0]
    ? createDateKey(filteredEvents[0].date)
    : "";
}

function renderCalendarExpansionState() {
  if (!calendarShell || !calendarContent || !calendarToggle) return;

  calendarShell.classList.toggle("is-collapsed", !calendarState.isExpanded);
  calendarToggle.textContent = calendarState.isExpanded
    ? "Hide Calendar"
    : "Load Calendar";
  calendarToggle.setAttribute("aria-expanded", String(calendarState.isExpanded));
}

function getAllEvents() {
  return Array.from(calendarState.months.values())
    .flatMap((month) =>
      month.events.map((event) => ({
        ...event,
        dateKey: createDateKey(event.date),
        monthLabel: month.label,
      }))
    )
    .sort((left, right) => left.date - right.date);
}

function formatEventDate(date) {
  return `${weekdayNames[date.getDay()]}, ${monthNames[date.getMonth()]} ${date.getDate()}`;
}

function renderFeaturedEvents() {
  if (!featuredEvents) return;

  const featured = getAllEvents()
    .filter((event) => event.featured)
    .slice(0, 3);

  if (!featured.length) {
    featuredEvents.innerHTML = `
      <p class="empty-state">
        Call the Aerie for this week's schedule and special events.
      </p>
    `;
    return;
  }

  featuredEvents.innerHTML = featured
    .map(
      (event) => `
        <div class="featured-event">
          <strong>${event.title}</strong>
          <span>${formatEventDate(event.date)} · ${event.time}</span>
          <p>${event.description}</p>
        </div>
      `
    )
    .join("");
}

function renderCalendarToolbar() {
  if (!calendarToolbar) return;

  const activeMonth = getActiveMonth();

  if (!activeMonth) return;

  calendarToolbar.innerHTML = `
    <button class="calendar-nav" type="button" data-direction="-1" aria-label="Previous month">
      Previous
    </button>
    <div class="calendar-current">
      <p class="calendar-current-label">Viewing</p>
      <strong>${activeMonth.label}</strong>
    </div>
    <button class="calendar-nav" type="button" data-direction="1" aria-label="Next month">
      Next
    </button>
  `;
}

function renderCalendarDetail() {
  if (!calendarDetail) return;

  const activeMonth = getActiveMonth();

  if (!activeMonth) {
    calendarDetail.innerHTML = "<p>No calendar data available.</p>";
    return;
  }

  const activeEvents = getSelectedEventsForMonth(activeMonth);

  if (!activeEvents.length) {
    calendarDetail.innerHTML =
      "<p>No events match this filter for the selected month yet. Try another category or month.</p>";
    return;
  }

  calendarDetail.innerHTML = `
    <p class="calendar-detail-label">Event Details</p>
    <h3>${formatEventDate(activeEvents[0].date)}</h3>
    ${activeEvents
      .map(
        (event) => `
          <div class="calendar-detail-item">
            <p class="calendar-detail-meta">${event.title} · ${event.time}</p>
            <p>${event.description}</p>
          </div>
        `
      )
      .join("")}
  `;
}

function renderCalendarMonth() {
  if (!eventsGrid) return;

  const activeMonth = getActiveMonth();

  if (!activeMonth) {
    eventsGrid.innerHTML = "<p>No calendar data available.</p>";
    return;
  }

  syncSelectedDate(activeMonth);

  const monthStart = new Date(activeMonth.year, activeMonth.month, 1);
  const daysInMonth = new Date(activeMonth.year, activeMonth.month + 1, 0).getDate();
  const leadingBlankDays = monthStart.getDay();
  const filteredEvents = getFilteredEvents(activeMonth.events);
  const eventMap = filteredEvents.reduce((map, event) => {
    const dayValue = event.date.getDate();
    const existing = map.get(dayValue) || [];
    existing.push(event);
    map.set(dayValue, existing);
    return map;
  }, new Map());

  const dayCells = [];
  const agendaGroups = Array.from(eventMap.entries())
    .sort((left, right) => left[0] - right[0])
    .map(([dayValue, dayEvents]) => {
      const date = dayEvents[0].date;
      const isSelected =
        createDateKey(date) === calendarState.selectedDateKey;

      return `
        <button
          class="calendar-agenda-day${isSelected ? " is-selected" : ""}"
          type="button"
          data-date-key="${createDateKey(date)}"
        >
          <div class="calendar-agenda-date">
            <span class="calendar-agenda-weekday">${weekdayNames[date.getDay()]}</span>
            <strong>${monthNames[date.getMonth()]} ${dayValue}</strong>
          </div>
          <div class="calendar-agenda-events">
            ${dayEvents
              .map(
                (event) => `
                  <div class="calendar-agenda-event">
                    <p class="calendar-agenda-title">${event.title}</p>
                    <p class="calendar-agenda-time">${event.time}</p>
                  </div>
                `
              )
              .join("")}
          </div>
        </button>
      `;
    });

  for (let blankIndex = 0; blankIndex < leadingBlankDays; blankIndex += 1) {
    dayCells.push('<div class="calendar-day calendar-day-blank" aria-hidden="true"></div>');
  }

  for (let dayNumber = 1; dayNumber <= daysInMonth; dayNumber += 1) {
    const dayEvents = eventMap.get(dayNumber) || [];
    const firstEvent = dayEvents[0];
    const isSelected =
      firstEvent && createDateKey(firstEvent.date) === calendarState.selectedDateKey;

    dayCells.push(`
      <button
        class="calendar-day${dayEvents.length ? " has-event" : ""}${isSelected ? " is-selected" : ""}"
        type="button"
        ${firstEvent ? `data-date-key="${createDateKey(firstEvent.date)}"` : "disabled"}
      >
        <span class="calendar-day-number">${dayNumber}</span>
        ${
          firstEvent
            ? `<span class="calendar-day-title">${firstEvent.title}</span>
               <span class="calendar-day-time">${firstEvent.time}</span>
               ${
                 dayEvents.length > 1
                   ? `<span class="calendar-day-count">+${dayEvents.length - 1} more</span>`
                   : ""
               }`
            : ""
        }
      </button>
    `);
  }

  eventsGrid.innerHTML = `
    <div class="calendar-header">
      <h3>${activeMonth.label}</h3>
      <p>
        ${
          filteredEvents.length
            ? "Use the filter to focus the month view and reduce scrolling."
            : "No events match this filter for the current month."
        }
      </p>
    </div>
    <div class="calendar-weekdays">
      ${weekdayNames.map((day) => `<span>${day}</span>`).join("")}
    </div>
    <div class="calendar-grid">
      ${dayCells.join("")}
    </div>
    <div class="calendar-agenda">
      ${
        agendaGroups.length
          ? agendaGroups.join("")
          : "<p class=\"calendar-agenda-empty\">No events are listed for this month yet.</p>"
      }
    </div>
  `;
}

function handleCalendarToolbarClick(event) {
  const button = event.target.closest("[data-direction]");

  if (!button) return;

  const activeMonth = getActiveMonth();

  if (!activeMonth) return;

  const direction = Number(button.dataset.direction);
  const nextMonthDate = new Date(
    activeMonth.year,
    activeMonth.month + direction,
    1
  );
  const nextMonth = getMonthData(
    nextMonthDate.getFullYear(),
    nextMonthDate.getMonth()
  );

  calendarState.activeMonthKey = nextMonth.id;
  syncSelectedDate(nextMonth);

  renderCalendarToolbar();
  renderCalendarMonth();
  renderCalendarDetail();
}

function handleCalendarDayClick(event) {
  const dayButton = event.target.closest("[data-date-key]");

  if (!dayButton) return;

  calendarState.selectedDateKey = dayButton.dataset.dateKey;

  renderCalendarMonth();
  renderCalendarDetail();
}

function handleCalendarFilterChange(event) {
  calendarState.activeFilter = event.target.value;

  const activeMonth = getActiveMonth();
  syncSelectedDate(activeMonth);

  renderCalendarMonth();
  renderCalendarDetail();
}

function handleCalendarToggle() {
  calendarState.isExpanded = !calendarState.isExpanded;
  renderCalendarExpansionState();
}

function handleMobileCalendarChange(event) {
  calendarState.isExpanded = !event.matches;
  renderCalendarExpansionState();
}

function initCalendar() {
  calendarState.months = buildSeededMonths();

  const now = new Date();
  const initialMonth = getMonthData(now.getFullYear(), now.getMonth());

  if (!initialMonth) return;

  calendarState.activeMonthKey = initialMonth.id;
  syncSelectedDate(initialMonth);

  renderFeaturedEvents();
  renderCalendarToolbar();
  renderCalendarMonth();
  renderCalendarDetail();
  renderCalendarExpansionState();

  if (calendarToolbar) {
    calendarToolbar.addEventListener("click", handleCalendarToolbarClick);
  }

  if (eventsGrid) {
    eventsGrid.addEventListener("click", handleCalendarDayClick);
  }

  if (calendarFilter) {
    calendarFilter.addEventListener("change", handleCalendarFilterChange);
  }

  if (calendarToggle) {
    calendarToggle.addEventListener("click", handleCalendarToggle);
  }

  mobileCalendarQuery.addEventListener("change", handleMobileCalendarChange);
}

function initRevealAnimations() {
  const revealElements = document.querySelectorAll("[data-reveal]");

  if (!("IntersectionObserver" in window)) {
    revealElements.forEach((element) => {
      element.classList.add("is-visible");
    });
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    {
      threshold: 0.15,
      rootMargin: "0px 0px -60px 0px",
    }
  );

  revealElements.forEach((element, index) => {
    element.style.transitionDelay = `${Math.min(index * 70, 420)}ms`;
    observer.observe(element);
  });
}

function toggleMenu() {
  if (!siteNav || !menuButton) return;

  siteNav.classList.toggle("open");
  menuButton.setAttribute(
    "aria-expanded",
    String(siteNav.classList.contains("open"))
  );
}

function closeMenuOnNavClick() {
  if (!siteNav || !menuButton) return;

  const links = siteNav.querySelectorAll("a");

  links.forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}

function handleRentalFormSubmit(event) {
  event.preventDefault();

  if (!rentalForm || !formStatus) return;

  const formData = new FormData(rentalForm);
  const inquiry = Object.fromEntries(formData.entries());

  formStatus.textContent = `Thanks, ${inquiry.name}. This form is ready for a real email or backend hookup, but it does not send messages yet.`;

  rentalForm.reset();
}

function init() {
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  initCalendar();
  initRevealAnimations();

  if (menuButton) {
    menuButton.addEventListener("click", toggleMenu);
  }

  if (rentalForm) {
    rentalForm.addEventListener("submit", handleRentalFormSubmit);
  }

  closeMenuOnNavClick();
}

init();
