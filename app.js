const STORAGE_KEYS = {
    theme: "sunday-edit-theme",
    user: "sunday-edit-user",
    stories: "sunday-edit-stories",
    saved: "sunday-edit-saved",
    liked: "sunday-edit-liked",
    newsletter: "sunday-edit-newsletter",
    timeZone: "sunday-edit-time-zone",
    style: "sunday-edit-style"
};

const imageUrl = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1000&q=80`;
const initialStories = [
    {
        id: "small-rituals",
        title: "The quiet joy of a morning with nowhere to be",
        category: "Slow living",
        date: "2025-05-18",
        readTime: "5 min read",
        author: "Mara Ellis",
        excerpt: "On leaving the first hour of the day wonderfully, deliberately unclaimed.",
        content: "There is a particular kind of morning that belongs only to you. No alarm negotiated with a calendar, no hurried coffee taken standing up. Just the kettle beginning its familiar song and the day, still a little soft around the edges.\n\nI have been trying to leave the first hour unclaimed. The phone stays face down. The small list of things that need doing can wait until the light has properly reached the kitchen table.\n\nIt turns out a slow morning isn't empty time. It's time with room enough to notice. The steam above the mug. The neighbor's radio through an open window. The fact that, for once, nobody is asking you to be anywhere else.",
        image: imageUrl("photo-1445116572660-236099ec97a0"),
        likes: 42,
        featured: true
    },
    {
        id: "bookshops",
        title: "A small love letter to getting lost in a bookshop",
        category: "Culture",
        date: "2025-05-14",
        readTime: "4 min read",
        author: "Theo Morgan",
        excerpt: "No list, no hurry. Just the lovely chance encounter of a book you didn't know you needed.",
        content: "A bookshop is one of the few places where getting lost is the whole point. You arrive looking for one thing and leave with a book that seems to have been waiting patiently for you.\n\nThere is no algorithm for the way a spine catches your eye from two shelves away, or the little thrill of opening a page at random and finding a sentence that feels like a note left just for you.\n\nSo go without a list next time. Leave a little room in your bag, and even more in your afternoon.",
        image: imageUrl("photo-1507842217343-583bb7270b66"),
        likes: 36
    },
    {
        id: "coast-path",
        title: "Taking the long way home, by the coast",
        category: "Field notes",
        date: "2025-05-10",
        readTime: "6 min read",
        author: "June Parker",
        excerpt: "A notebook, a good pair of shoes, and absolutely no interest in the quickest route.",
        content: "The path was longer than we remembered, which felt like a gift. It dipped down towards the water, wandered behind a stand of grass, and eventually arrived at a beach with no name on the map.\n\nWe walked slowly enough to notice the small things: the blue-grey of the morning tide, a feather caught in the footpath, the salt on our sleeves. There is something comforting about a destination you reach by accident.\n\nWe got home late, sand in our shoes, and not a single regret about the route.",
        image: imageUrl("photo-1473116763249-2ffaa81b3d81"),
        likes: 29
    },
    {
        id: "market-peaches",
        title: "Peaches, paper bags, and the Saturday market",
        category: "Good things",
        date: "2025-05-06",
        readTime: "3 min read",
        author: "Mara Ellis",
        excerpt: "A short ode to seasonal fruit and the nice people who know exactly when it's ready.",
        content: "The market arrives with the season's first peaches: warm from the crate, a little imperfect, and fragrant enough to make the walk home feel like a very good idea.\n\nThe woman at the stall tells us which ones are ready today. We choose four, careful not to bruise them, and she tucks them into a paper bag with a small smile.\n\nSome good things ask very little of us. Find them, carry them home, share one with someone you like.",
        image: imageUrl("photo-1543168256-418811576931"),
        likes: 51
    },
    {
        id: "analog-afternoons",
        title: "In praise of an afternoon without a plan",
        category: "Slow living",
        date: "2025-04-29",
        readTime: "5 min read",
        author: "Theo Morgan",
        excerpt: "What happens when you let a free afternoon be free, instead of filling every corner.",
        content: "An unscheduled afternoon can feel a little like standing in an empty room. Then the small ideas begin to arrive: mend the button, call your sister, walk until the street looks unfamiliar.\n\nWe are so used to treating open time as a problem to solve. But some of the nicest memories begin in the hours we didn't arrange in advance.\n\nLeave a little white space in the week. See what finds its way in.",
        image: imageUrl("photo-1441986300917-64674bd600d8"),
        likes: 24
    },
    {
        id: "found-objects",
        title: "The lovely, ordinary things we choose to keep",
        category: "Culture",
        date: "2025-04-21",
        readTime: "7 min read",
        author: "June Parker",
        excerpt: "A chipped bowl, a postcard from nowhere, and the stories our everyday objects hold.",
        content: "On the shelf by the kitchen door there is a small blue bowl with a chip on its rim. It holds keys, spare buttons, and the occasional pebble brought home in a coat pocket.\n\nIt isn't valuable, and it isn't particularly beautiful. But it came from a friend who knew exactly what color I liked, and somehow that has been enough to keep it close through three different homes.\n\nThe things we keep are sometimes less about what they are, and more about who we remember when we see them.",
        image: imageUrl("photo-1490312278390-ab64016e0aa9"),
        likes: 33
    }
];

const toast = document.querySelector("#toast");
let toastTimer;
function showToast(message) {
    toast.textContent = message;
    toast.classList.add("visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("visible"), 2800);
}

function readStorage(key, fallback) {
    try {
        const value = localStorage.getItem(key);
        return value === null ? fallback : JSON.parse(value);
    } catch (error) {
        console.error(`Could not read saved ${key} data.`, error);
        showToast("Saved data could not be loaded. Your browser storage may be unavailable.");
        return fallback;
    }
}

function saveStorage(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
    } catch (error) {
        console.error(`Could not save ${key} data.`, error);
        showToast("Could not save changes in this browser. Check your storage settings.");
        return false;
    }
}

function isStory(value) {
    return value && typeof value.id === "string" && typeof value.title === "string" &&
        typeof value.category === "string" && typeof value.date === "string" &&
        typeof value.excerpt === "string" && typeof value.content === "string";
}

const savedStories = readStorage(STORAGE_KEYS.stories, null);
let stories = Array.isArray(savedStories) && savedStories.every(isStory) ? savedStories : initialStories;
let savedIds = readStorage(STORAGE_KEYS.saved, []);
let likedIds = readStorage(STORAGE_KEYS.liked, []);
if (!Array.isArray(savedIds)) savedIds = [];
if (!Array.isArray(likedIds)) likedIds = [];
let currentUser = readStorage(STORAGE_KEYS.user, null);
let selectedCategory = "All";
let query = "";
let sortOrder = "latest";
let themeMode = readStorage(STORAGE_KEYS.theme, "auto");
const availableStyles = ["classic", "botanical", "coastal", "ink"];
let uiStyle = readStorage(STORAGE_KEYS.style, "classic");
if (!availableStyles.includes(uiStyle)) uiStyle = "classic";
const deviceTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
let selectedTimeZone = readStorage(STORAGE_KEYS.timeZone, "local");
if (selectedTimeZone !== "local" && !isValidTimeZone(selectedTimeZone)) selectedTimeZone = "local";

const loginModal = document.querySelector("#login-modal");
const composeModal = document.querySelector("#compose-modal");
const storyModal = document.querySelector("#story-modal");
const appearanceModal = document.querySelector("#appearance-modal");
const featuredContainer = document.querySelector("#featured-story");
const grid = document.querySelector("#story-grid");
const emptyState = document.querySelector("#empty-state");

function updateTheme() {
    const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const theme = themeMode === "auto" ? (systemDark ? "dark" : "light") : themeMode;
    document.documentElement.dataset.theme = theme;
    document.querySelector("#theme-icon").textContent = themeMode === "auto" ? "◐" : theme === "dark" ? "☾" : "☼";
    document.querySelector("#theme-label").textContent = themeMode[0].toUpperCase() + themeMode.slice(1);
    document.querySelector("#theme-button").title = `Theme: ${themeMode}. Click to change.`;
    document.querySelector("#theme-button").setAttribute("aria-label", `Color theme: ${themeMode}. Click to change.`);
}

function cycleTheme() {
    themeMode = themeMode === "auto" ? "light" : themeMode === "light" ? "dark" : "auto";
    saveStorage(STORAGE_KEYS.theme, themeMode);
    updateTheme();
}

function applyStyle(style) {
    uiStyle = style;
    document.documentElement.dataset.style = uiStyle;
    document.querySelectorAll("[data-style-choice]").forEach((button) => {
        button.setAttribute("aria-pressed", String(button.dataset.styleChoice === uiStyle));
    });
}

applyStyle(uiStyle);

function openAppearanceSettings() {
    document.querySelector("#left-menu").open = false;
    appearanceModal.showModal();
}

document.querySelector("#appearance-button").addEventListener("click", openAppearanceSettings);
document.querySelector("#menu-configure").addEventListener("click", openAppearanceSettings);
document.querySelectorAll("[data-style-choice]").forEach((button) => {
    button.addEventListener("click", () => {
        const style = button.dataset.styleChoice;
        if (!availableStyles.includes(style)) return;
        if (!saveStorage(STORAGE_KEYS.style, style)) return;
        applyStyle(style);
        document.querySelector("#style-saved-note").textContent = "Your style is saved on this device.";
    });
});
document.querySelector("#reset-style").addEventListener("click", () => {
    if (!saveStorage(STORAGE_KEYS.style, "classic")) return;
    applyStyle("classic");
    document.querySelector("#style-saved-note").textContent = "Sunday Classic is ready.";
});

function isValidTimeZone(timeZone) {
    try {
        new Intl.DateTimeFormat("en", { timeZone });
        return true;
    } catch {
        return false;
    }
}

function getTimeZones() {
    if (typeof Intl.supportedValuesOf === "function") return Intl.supportedValuesOf("timeZone");
    return [
        "Africa/Cairo", "Africa/Johannesburg", "America/Anchorage", "America/Argentina/Buenos_Aires",
        "America/Chicago", "America/Denver", "America/Los_Angeles", "America/Mexico_City",
        "America/New_York", "America/Sao_Paulo", "Asia/Bangkok", "Asia/Dubai", "Asia/Hong_Kong",
        "Asia/Jakarta", "Asia/Kolkata", "Asia/Kathmandu", "Asia/Seoul", "Asia/Shanghai",
        "Asia/Singapore", "Asia/Tokyo", "Australia/Adelaide", "Australia/Perth", "Australia/Sydney",
        "Europe/Amsterdam", "Europe/Athens", "Europe/Berlin", "Europe/Istanbul", "Europe/London",
        "Europe/Madrid", "Europe/Moscow", "Europe/Paris", "Pacific/Auckland", "Pacific/Honolulu",
        "UTC"
    ];
}

const timeZones = getTimeZones();

function readableTimeZone(timeZone) {
    if (timeZone === "Asia/Kolkata" || timeZone === "Asia/Calcutta") return `Kolkata — India (${timeZone})`;
    const city = timeZone.split("/").pop().replace(/_/g, " ");
    const region = timeZone.split("/")[0].replace(/_/g, " ");
    return `${city} — ${region} (${timeZone})`;
}

function timeZoneOffset(timeZone) {
    try {
        const parts = new Intl.DateTimeFormat("en", {
            timeZone,
            timeZoneName: "shortOffset"
        }).formatToParts(new Date());
        const offset = parts.find((part) => part.type === "timeZoneName");
        return offset ? offset.value.replace("GMT", "UTC") : timeZone;
    } catch {
        return timeZone;
    }
}

function populateTimeZones(filter = "") {
    const select = document.querySelector("#timezone-select");
    const search = filter.trim().toLowerCase();
    const selected = selectedTimeZone;
    const groups = new Map();
    const aliasZones = search === "india" || search === "kolkata" || search === "calcutta" ||
        search === "asia/kolkata" || search === "asia/calcutta"
        ? timeZones.filter((timeZone) => timeZone === "Asia/Calcutta" || timeZone === "Asia/Kolkata")
        : timeZones;
    aliasZones.forEach((timeZone) => {
        const label = readableTimeZone(timeZone);
        const searchAliases = timeZone === "Asia/Calcutta" || timeZone === "Asia/Kolkata"
            ? "India Kolkata Calcutta Asia/Kolkata Asia/Calcutta"
            : "";
        if (search && !`${label} ${timeZoneOffset(timeZone)} ${searchAliases}`.toLowerCase().includes(search)) return;
        const region = timeZone.split("/")[0].replace(/_/g, " ");
        if (!groups.has(region)) groups.set(region, []);
        groups.get(region).push({ timeZone, label });
    });

    select.replaceChildren();
    if (!search || "device local time zone".includes(search)) {
        const localOption = document.createElement("option");
        localOption.value = "local";
        localOption.textContent = `Device time zone — ${deviceTimeZone}`;
        select.append(localOption);
    }
    groups.forEach((entries, region) => {
        const group = document.createElement("optgroup");
        group.label = region;
        entries.forEach(({ timeZone, label }) => {
            const option = document.createElement("option");
            option.value = timeZone;
            option.textContent = `${label} · ${timeZoneOffset(timeZone)}`;
            group.append(option);
        });
        select.append(group);
    });

    const selectedOption = Array.from(select.options).find((option) => option.value === selected);
    if (selectedOption) {
        selectedOption.selected = true;
    } else if (select.options.length) {
        select.selectedIndex = 0;
    }
    if (!select.options.length) {
        const noResults = document.createElement("option");
        noResults.textContent = "No matching time zones";
        noResults.disabled = true;
        select.append(noResults);
    }
}

function updateClock() {
    const timeZone = selectedTimeZone === "local" ? deviceTimeZone : selectedTimeZone;
    const now = new Date();
    document.querySelector("#header-time").textContent = new Intl.DateTimeFormat(undefined, {
        timeZone,
        hour: "2-digit",
        minute: "2-digit"
    }).format(now);
    document.querySelector("#header-date").textContent = new Intl.DateTimeFormat(undefined, {
        timeZone,
        weekday: "short",
        month: "short",
        day: "numeric"
    }).format(now);
    document.querySelector("#timezone-note").textContent = `${selectedTimeZone === "local" ? "Device time zone" : readableTimeZone(timeZone)} · ${timeZoneOffset(timeZone)}. Updates automatically.`;
}

populateTimeZones();
updateClock();
setInterval(updateClock, 1000);
document.querySelector("#timezone-search").addEventListener("input", (event) => {
    populateTimeZones(event.target.value);
});
document.querySelector("#timezone-select").addEventListener("change", (event) => {
    selectedTimeZone = event.target.value;
    if (!saveStorage(STORAGE_KEYS.timeZone, selectedTimeZone)) return;
    updateClock();
});
document.addEventListener("click", (event) => {
    const picker = document.querySelector("#clock-picker");
    if (picker.open && !picker.contains(event.target)) picker.open = false;
});

window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
    if (themeMode === "auto") updateTheme();
});
updateTheme();

function formatDate(dateString) {
    const date = new Date(`${dateString}T12:00:00`);
    return new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric" }).format(date);
}

function safeImage(value) {
    if (typeof value !== "string" || !value.trim()) return "";
    try {
        const url = new URL(value);
        return ["https:", "http:"].includes(url.protocol) ? url.href : "";
    } catch {
        return "";
    }
}

function imageStyle(url) {
    const safeUrl = safeImage(url);
    return safeUrl ? `background-image: url("${safeUrl.replace(/["\\\n\r]/g, "")}")` : "";
}

function avatarInitial(name) {
    return (name || "S").trim().charAt(0).toUpperCase();
}

function filteredStories() {
    return stories.filter((story) => {
        const matchesCategory = selectedCategory === "All" || story.category === selectedCategory;
        const searchable = `${story.title} ${story.category} ${story.author} ${story.excerpt}`.toLowerCase();
        return matchesCategory && searchable.includes(query.toLowerCase());
    });
}

function storyMeta(story) {
    return `<div class="story-meta"><span class="meta-category">${escapeHtml(story.category)}</span><span class="meta-dot">✳</span><span>${formatDate(story.date)}</span><span class="meta-dot">·</span><span>${escapeHtml(story.readTime || "4 min read")}</span></div>`;
}

function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[character]);
}

function authorMarkup(name) {
    const safeName = escapeHtml(name || "Sunday Edit");
    return `<div class="author"><span class="author-avatar">${escapeHtml(avatarInitial(name))}</span><span>${safeName}</span></div>`;
}

function cardMarkup(story) {
    const saved = savedIds.includes(story.id);
    const liked = likedIds.includes(story.id);
    return `<article class="story-card">
        <div class="card-image-wrap">
            <button class="card-image open-story" type="button" data-story-id="${escapeHtml(story.id)}" style="${imageStyle(story.image)}" aria-label="Read ${escapeHtml(story.title)}"><span class="card-category">${escapeHtml(story.category)}</span></button>
            <button class="card-save ${saved ? "is-active" : ""}" type="button" data-action="save" data-story-id="${escapeHtml(story.id)}" aria-label="${saved ? "Remove saved story" : "Save story"}" aria-pressed="${saved}">${saved ? "♥" : "♡"}</button>
        </div>
        <div class="card-copy">${storyMeta(story)}<h3>${escapeHtml(story.title)}</h3><p class="card-excerpt">${escapeHtml(story.excerpt)}</p>
            <div class="card-footer">${authorMarkup(story.author)}<button class="story-action ${liked ? "is-active" : ""}" type="button" data-action="like" data-story-id="${escapeHtml(story.id)}" aria-label="${liked ? "Unlike story" : "Like story"}" aria-pressed="${liked}"><span class="action-icon">${liked ? "♥" : "♡"}</span>${story.likes || 0}</button></div>
        </div>
    </article>`;
}

function featuredMarkup(story) {
    const saved = savedIds.includes(story.id);
    const liked = likedIds.includes(story.id);
    return `<div class="featured-image" style="${imageStyle(story.image)}"><span class="featured-label">THE SUNDAY READ &nbsp; ✳</span><span class="featured-caption">A NOTE TO TAKE WITH YOU</span></div>
        <div class="featured-copy">${storyMeta(story)}
            <h3>${escapeHtml(story.title)}</h3><p>${escapeHtml(story.excerpt)}</p>
            <div class="featured-bottom">${authorMarkup(story.author)}<div class="featured-tools">
                <button class="story-action ${liked ? "is-active" : ""}" type="button" data-action="like" data-story-id="${escapeHtml(story.id)}" aria-label="${liked ? "Unlike story" : "Like story"}" aria-pressed="${liked}"><span class="action-icon">${liked ? "♥" : "♡"}</span>${story.likes || 0}</button>
                <button class="story-action ${saved ? "is-active" : ""}" type="button" data-action="save" data-story-id="${escapeHtml(story.id)}" aria-label="${saved ? "Remove saved story" : "Save story"}" aria-pressed="${saved}"><span class="action-icon">${saved ? "♥" : "♧"}</span></button>
                <button class="story-action" type="button" data-action="read" data-story-id="${escapeHtml(story.id)}">Read story <span class="action-icon">↗</span></button>
            </div></div>
        </div>`;
}

function renderStories() {
    const results = filteredStories();
    const featured = results.find((story) => story.featured);
    const rest = results.filter((story) => story.id !== (featured && featured.id));
    rest.sort((a, b) => {
        if (sortOrder === "popular") return (b.likes || 0) - (a.likes || 0);
        const dateOrder = new Date(b.date) - new Date(a.date);
        return sortOrder === "oldest" ? -dateOrder : dateOrder;
    });
    featuredContainer.innerHTML = featured ? featuredMarkup(featured) : "";
    grid.innerHTML = rest.map(cardMarkup).join("");
    emptyState.hidden = results.length !== 0;
}

function requireLogin() {
    if (currentUser && currentUser.name) return true;
    loginModal.showModal();
    showToast("Sign in first to save, like, or publish a story.");
    return false;
}

function showStory(id) {
    const story = stories.find((item) => item.id === id);
    if (!story) return;
    const image = document.querySelector("#story-modal-image");
    image.style.backgroundImage = imageStyle(story.image).replace(/^background-image:\s*/, "");
    image.hidden = !safeImage(story.image);
    document.querySelector("#story-modal-meta").textContent = `${story.category}  ·  ${formatDate(story.date)}  ·  ${story.readTime || "4 min read"}`;
    document.querySelector("#story-modal-title").textContent = story.title;
    document.querySelector("#story-modal-byline").textContent = `A story by ${story.author || "Sunday Edit"}`;
    document.querySelector("#story-modal-content").textContent = story.content || story.excerpt;
    storyModal.showModal();
}

function toggleStoryList(key, id, type) {
    if (!requireLogin()) return;
    const list = key === STORAGE_KEYS.saved ? savedIds : likedIds;
    const wasIncluded = list.includes(id);
    const next = wasIncluded ? list.filter((item) => item !== id) : [...list, id];
    if (!saveStorage(key, next)) return;
    if (key === STORAGE_KEYS.saved) savedIds = next;
    else likedIds = next;
    if (key === STORAGE_KEYS.liked) {
        const story = stories.find((item) => item.id === id);
        if (story) {
            story.likes = Math.max(0, (story.likes || 0) + (wasIncluded ? -1 : 1));
            if (!saveStorage(STORAGE_KEYS.stories, stories)) story.likes -= wasIncluded ? -1 : 1;
        }
    }
    renderStories();
    showToast(wasIncluded ? `Story ${type === "saved" ? "removed from" : "removed from"} your ${type} list.` : `Story added to your ${type} list.`);
}

document.querySelectorAll(".theme-button, #footer-theme").forEach((button) => button.addEventListener("click", cycleTheme));
document.querySelector("#account-button").addEventListener("click", () => {
    if (currentUser && currentUser.name) {
        if (window.confirm(`You're signed in as ${currentUser.name}. Sign out?`)) {
            currentUser = null;
            saveStorage(STORAGE_KEYS.user, null);
            document.querySelector("#account-button").innerHTML = 'Log in <span>↗</span>';
            showToast("You have been signed out.");
        }
        return;
    }
    loginModal.showModal();
});

document.querySelector("#login-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const user = { name: String(formData.get("name")).trim(), email: String(formData.get("email")).trim() };
    if (!user.name || !user.email) return;
    if (!saveStorage(STORAGE_KEYS.user, user)) return;
    currentUser = user;
    document.querySelector("#account-button").innerHTML = `${escapeHtml(user.name.split(" ")[0])} <span>↗</span>`;
    loginModal.close();
    showToast(`Welcome in, ${user.name.split(" ")[0]}.`);
});

document.querySelector("#write-button").addEventListener("click", () => {
    if (!requireLogin()) return;
    composeModal.showModal();
});

document.querySelector("#compose-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const image = String(formData.get("image") || "").trim();
    if (image && !safeImage(image)) {
        showToast("Please use a valid http or https cover image URL.");
        return;
    }
    const story = {
        id: `story-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        title: String(formData.get("title")).trim(),
        category: String(formData.get("category")),
        date: new Date().toISOString().slice(0, 10),
        readTime: String(formData.get("readTime")),
        author: currentUser.name,
        excerpt: String(formData.get("excerpt")).trim(),
        content: String(formData.get("content")).trim(),
        image: image || "",
        likes: 0
    };
    const updatedStories = [story, ...stories];
    if (!saveStorage(STORAGE_KEYS.stories, updatedStories)) return;
    stories = updatedStories;
    event.currentTarget.reset();
    composeModal.close();
    selectedCategory = "All";
    query = "";
    document.querySelector("#search-input").value = "";
    document.querySelectorAll(".filter-chip").forEach((chip) => chip.classList.toggle("selected", chip.dataset.category === "All"));
    renderStories();
    document.querySelector("#stories").scrollIntoView({ behavior: "smooth" });
    showToast("Your story is published on this device. Lovely work.");
});

document.querySelector("#category-list").addEventListener("click", (event) => {
    const button = event.target.closest("[data-category]");
    if (!button) return;
    selectedCategory = button.dataset.category;
    document.querySelectorAll(".filter-chip").forEach((chip) => chip.classList.toggle("selected", chip === button));
    renderStories();
});

document.querySelector("#search-input").addEventListener("input", (event) => {
    query = event.target.value.trim();
    renderStories();
});

document.querySelector("#sort-select").addEventListener("change", (event) => {
    sortOrder = event.target.value;
    renderStories();
});

document.querySelector("#clear-filters").addEventListener("click", () => {
    selectedCategory = "All";
    query = "";
    document.querySelector("#search-input").value = "";
    document.querySelectorAll(".filter-chip").forEach((chip) => chip.classList.toggle("selected", chip.dataset.category === "All"));
    renderStories();
});

document.querySelector("#story-grid").addEventListener("click", (event) => {
    const action = event.target.closest("[data-action]");
    if (action) {
        const id = action.dataset.storyId;
        if (action.dataset.action === "save") toggleStoryList(STORAGE_KEYS.saved, id, "saved");
        if (action.dataset.action === "like") toggleStoryList(STORAGE_KEYS.liked, id, "liked");
        if (action.dataset.action === "read") showStory(id);
        return;
    }
    const card = event.target.closest(".open-story");
    if (card) showStory(card.dataset.storyId);
});

featuredContainer.addEventListener("click", (event) => {
    const action = event.target.closest("[data-action]");
    if (!action) return;
    const id = action.dataset.storyId;
    if (action.dataset.action === "save") toggleStoryList(STORAGE_KEYS.saved, id, "saved");
    if (action.dataset.action === "like") toggleStoryList(STORAGE_KEYS.liked, id, "liked");
    if (action.dataset.action === "read") showStory(id);
});

document.querySelectorAll("[data-close]").forEach((button) => button.addEventListener("click", () => {
    button.closest("dialog").close();
}));

document.querySelectorAll("dialog").forEach((dialog) => dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
}));

document.querySelector("#newsletter-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const email = document.querySelector("#newsletter-email").value.trim();
    if (!email) return;
    if (!saveStorage(STORAGE_KEYS.newsletter, email)) return;
    document.querySelector("#newsletter-message").textContent = "YOU'RE ON THE LIST — THIS DEMO KEEPS YOUR ADDRESS ON THIS DEVICE.";
    event.currentTarget.reset();
});

const leftMenu = document.querySelector("#left-menu");
document.querySelectorAll("#left-menu a").forEach((link) => link.addEventListener("click", () => {
    leftMenu.open = false;
}));
document.addEventListener("click", (event) => {
    if (leftMenu.open && !leftMenu.contains(event.target)) leftMenu.open = false;
});

const scrollSections = Array.from(document.querySelectorAll("main > section, #footer"));
const scrollUpButton = document.querySelector("#scroll-up");
const scrollDownButton = document.querySelector("#scroll-down");
const scrollPosition = document.querySelector("#scroll-position");

function currentSectionIndex() {
    const marker = window.scrollY + window.innerHeight * 0.35;
    let activeIndex = 0;
    scrollSections.forEach((section, index) => {
        if (section.getBoundingClientRect().top + window.scrollY <= marker) activeIndex = index;
    });
    return activeIndex;
}

function updateScrollControls() {
    const activeIndex = currentSectionIndex();
    scrollUpButton.disabled = activeIndex === 0;
    scrollDownButton.disabled = activeIndex === scrollSections.length - 1;
    scrollPosition.textContent = `${String(activeIndex + 1).padStart(2, "0")} / ${String(scrollSections.length).padStart(2, "0")}`;
}

function scrollToSection(direction) {
    const targetIndex = Math.max(0, Math.min(scrollSections.length - 1, currentSectionIndex() + direction));
    scrollSections[targetIndex].scrollIntoView({ behavior: "smooth", block: "start" });
}

scrollUpButton.addEventListener("click", () => scrollToSection(-1));
scrollDownButton.addEventListener("click", () => scrollToSection(1));
window.addEventListener("scroll", updateScrollControls, { passive: true });
window.addEventListener("resize", updateScrollControls);
updateScrollControls();

document.addEventListener("keydown", (event) => {
    if (event.key === "/" && !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) {
        event.preventDefault();
        document.querySelector("#search-input").focus();
    }
});

if (currentUser && currentUser.name) {
    document.querySelector("#account-button").innerHTML = `${escapeHtml(currentUser.name.split(" ")[0])} <span>↗</span>`;
}
renderStories();
