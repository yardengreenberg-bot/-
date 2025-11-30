// החלפת תצוגת לפני / אחרי (רק משחק ויזואלי קטן)
const toggleBtn = document.getElementById("toggle-view-btn");
const beforeCard = document.querySelector(".before-card");
const afterCard = document.querySelector(".after-card");
let showingBeforeAndAfter = true;

if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
        showingBeforeAndAfter = !showingBeforeAndAfter;
        if (showingBeforeAndAfter) {
            beforeCard.style.display = "block";
            afterCard.style.display = "block";
            toggleBtn.textContent = "אני רוצה לראות רק אחרי";
        } else {
            beforeCard.style.display = "none";
            afterCard.style.display = "block";
            toggleBtn.textContent = "הצג שוב לפני ואחרי";
        }
    });
}

// כרטיסי טכנולוגיות – לחיצה מציגה הסבר בתיבה למטה
const techCards = document.querySelectorAll(".tech-card");
const techBox = document.getElementById("tech-description-box");

if (techCards && techBox) {
    techCards.forEach(card => {
        card.addEventListener("click", () => {
            const desc = card.getAttribute("data-description");
            techBox.innerHTML = `<strong>${card.querySelector("h3").textContent}:</strong> ${desc}`;
        });
    });
}

// כפתורי הדגשת הטבלה
const highlightBtn = document.getElementById("highlight-table-btn");
const resetBtn = document.getElementById("reset-table-btn");
const tableRows = document.querySelectorAll(".concepts-table tr");

if (highlightBtn && resetBtn && tableRows.length > 0) {
    highlightBtn.addEventListener("click", () => {
        tableRows.forEach((row, index) => {
            if (index === 0) return; // דילוג על כותרת
            row.style.boxShadow = "0 0 6px rgba(0, 150, 0, 0.8)";
            row.style.transform = "scale(1.01)";
        });
    });

    resetBtn.addEventListener("click", () => {
        tableRows.forEach((row, index) => {
            row.style.boxShadow = "none";
            row.style.transform = "none";
        });
    });
}
