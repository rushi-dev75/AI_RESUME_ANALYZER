
const form = document.getElementById("resume-form");
const loading = document.getElementById("loading");
const result = document.getElementById("result");

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const file = document.getElementById("resume-file").files[0];

    if (!file) {
        alert("Please select a PDF resume.");
        return;
    }

    const formData = new FormData();
    formData.append("file", file);

    result.classList.add("hidden");
    loading.classList.remove("hidden");

    try {
        const response = await fetch("/upload-resume", {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        console.log("Backend response:", data);

        if (!response.ok) {
            throw new Error(data.detail || "Resume analysis failed");
        }

        if (!data.analysis) {
            throw new Error("Analysis data is missing");
        }

        const analysis = data.analysis;

        // Candidate name
        document.getElementById("r-name").textContent =
            analysis.candidate_name;

        // Overall score
        document.getElementById("r-score").textContent =
            analysis.overall_score;

        // Summary
        document.getElementById("r-summary").textContent =
            analysis.summary;

        // Skills
        displayList("r-skills", analysis.key_skills_found);

        // Missing or weak areas
        displayList("r-weak", analysis.missing_or_weak_areas);

        // Suggestions
        displayList("r-suggestions", analysis.suggestions);

        result.classList.remove("hidden");

    } catch (error) {
        console.error("Error:", error);
        alert("Something went wrong: " + error.message);

    } finally {
        loading.classList.add("hidden");
    }
});


// Display list items safely
function displayList(elementId, items) {

    const element = document.getElementById(elementId);

    element.replaceChildren();

    items.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item;
        element.appendChild(li);
    });
}
