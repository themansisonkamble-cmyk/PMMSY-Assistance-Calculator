/* =====================================================
   FISHASSIST V4 - FINAL SCRIPT.JS
===================================================== */


/* =====================================================
   1. GET HTML ELEMENTS
===================================================== */

const categorySelect = document.getElementById("category");
const activitySelect = document.getElementById("activity");
const projectCostInput = document.getElementById("projectCost");
const calculateBtn = document.getElementById("calculateBtn");

const resultSection = document.getElementById("resultSection");

const resultCategory = document.getElementById("resultCategory");
const resultActivity = document.getElementById("resultActivity");
const resultProjectCost = document.getElementById("resultProjectCost");
const resultEligibleCost = document.getElementById("resultEligibleCost");
const resultRate = document.getElementById("resultRate");
const resultAssistance = document.getElementById("resultAssistance");
const resultContribution = document.getElementById("resultContribution");

const documentsList = document.getElementById("documentsList");

const ceilingCheck = document.getElementById("ceilingCheck");

const printCategory = document.getElementById("printCategory");
const printActivity = document.getElementById("printActivity");
const printProjectCost = document.getElementById("printProjectCost");
const printEligibleCost = document.getElementById("printEligibleCost");
const printRate = document.getElementById("printRate");
const printAssistance = document.getElementById("printAssistance");
const printContribution = document.getElementById("printContribution");

const printEstimateId = document.getElementById("printEstimateId");
const printGeneratedDate = document.getElementById("printGeneratedDate");

const printDocuments = document.getElementById("printDocuments");


/* =====================================================
   2. PMMSY ACTIVITY DATA
===================================================== */

const activityData = {

    growout: {
        name: "New Grow-out Pond",

        ceiling: 800000,

        documents: [
            "Aadhaar / Identity Proof",
            "Bank Account Details",
            "Project Proposal / Project Report",
            "Land Ownership / Lease Documents",
            "Site / Land Related Documents",
            "Quotation / Cost Estimate",
            "Category Certificate, where applicable"
        ]
    },


    biofloc: {
        name: "Freshwater Biofloc",

        ceiling: 700000,

        documents: [
            "Aadhaar / Identity Proof",
            "Bank Account Details",
            "Project Proposal / Project Report",
            "Land Ownership / Lease Documents",
            "Biofloc Unit Cost Estimate / Quotation",
            "Site Related Documents",
            "Category Certificate, where applicable"
        ]
    },


    aquacultureInputs: {
        name: "Freshwater Aquaculture Inputs",

        ceiling: 100000,

        documents: [
            "Aadhaar / Identity Proof",
            "Bank Account Details",
            "Project Proposal / Project Report",
            "Aquaculture Input Details",
            "Quotation / Cost Estimate",
            "Category Certificate, where applicable"
        ]
    }

};


/* =====================================================
   3. CATEGORY DATA
===================================================== */

const categoryData = {

    general: {
        name: "General",
        rate: 40
    },

    scst: {
        name: "SC / ST",
        rate: 60
    },

    women: {
        name: "Women",
        rate: 60
    }

};


/* =====================================================
   4. FORMAT CURRENCY
===================================================== */

function formatCurrency(amount) {

    return "₹" + Number(amount).toLocaleString("en-IN", {
        maximumFractionDigits: 0
    });

}


/* =====================================================
   5. GET SELECTED CATEGORY
===================================================== */

function getSelectedCategory() {

    const category = categorySelect.value;

    if (!categoryData[category]) {
        return null;
    }

    return categoryData[category];

}


/* =====================================================
   6. GET SELECTED ACTIVITY
===================================================== */

function getSelectedActivity() {

    const activity = activitySelect.value;

    if (!activityData[activity]) {
        return null;
    }

    return activityData[activity];

}


/* =====================================================
   7. UPDATE DOCUMENT CHECKLIST
===================================================== */

function updateDocuments() {

    const category = getSelectedCategory();
    const activity = getSelectedActivity();

    documentsList.innerHTML = "";


    /* ---------------------------------------------
       Nothing selected yet
    --------------------------------------------- */

    if (!category || !activity) {

        documentsList.innerHTML = `
            <div class="documents-placeholder">
                Select your category and activity above
                to view the preliminary document checklist.
            </div>
        `;

        return;
    }


    /* ---------------------------------------------
       Copy activity documents
    --------------------------------------------- */

    let documents = [...activity.documents];


    /* ---------------------------------------------
       SC / ST document
    --------------------------------------------- */

    if (category.name === "SC / ST") {

        documents.push(
            "SC / ST Certificate"
        );

    }


    /* ---------------------------------------------
       Women applicant document
    --------------------------------------------- */

    if (category.name === "Women") {

        documents.push(
            "Women Applicant Supporting Documents, where applicable"
        );

    }


    /* ---------------------------------------------
       Remove duplicate documents
    --------------------------------------------- */

    documents = [...new Set(documents)];


    /* ---------------------------------------------
       Create checklist
    --------------------------------------------- */

    documents.forEach(function(documentName) {

        const item = document.createElement("div");

        item.className = "document-item";

        item.innerHTML = `
            <label class="document-check">
                <input type="checkbox">
                <span>${documentName}</span>
            </label>
        `;

        documentsList.appendChild(item);

    });

}


/* =====================================================
   8. UPDATE CEILING MESSAGE
===================================================== */

function updateCeilingMessage(cost, ceiling) {

    if (cost <= ceiling) {

        ceilingCheck.textContent =
            "Project cost is within the applicable activity ceiling.";

    } else {

        ceilingCheck.textContent =
            "Project cost exceeds the applicable activity ceiling. Assistance is calculated using the eligible cost ceiling.";

    }

}


/* =====================================================
   9. CALCULATE ASSISTANCE
===================================================== */

function calculateAssistance() {

    const categoryValue = categorySelect.value;
    const activityValue = activitySelect.value;
    const projectCost = Number(projectCostInput.value);


    /* ---------------------------------------------
       VALIDATION
    --------------------------------------------- */

    if (!categoryValue) {

        alert("Please select the applicant category.");

        categorySelect.focus();

        return;
    }


    if (!activityValue) {

        alert("Please select the fisheries activity.");

        activitySelect.focus();

        return;
    }


    if (!projectCost || projectCost <= 0) {

        alert("Please enter a valid project cost.");

        projectCostInput.focus();

        return;
    }


    /* ---------------------------------------------
       GET DATA
    --------------------------------------------- */

    const category = categoryData[categoryValue];

    const activity = activityData[activityValue];


    /* ---------------------------------------------
       CALCULATE ELIGIBLE COST
    --------------------------------------------- */

    let eligibleCost = projectCost;

    if (projectCost > activity.ceiling) {

        eligibleCost = activity.ceiling;

    }


    /* ---------------------------------------------
       ASSISTANCE RATE
    --------------------------------------------- */

    const rate = category.rate;


    /* ---------------------------------------------
       CALCULATE ASSISTANCE
    --------------------------------------------- */

    const assistance =
        eligibleCost * (rate / 100);


    /* ---------------------------------------------
       APPLICANT CONTRIBUTION
    --------------------------------------------- */

    const contribution =
        projectCost - assistance;


    /* ---------------------------------------------
       DISPLAY RESULT
    --------------------------------------------- */

    resultCategory.textContent =
        category.name;

    resultActivity.textContent =
        activity.name;

    resultProjectCost.textContent =
        formatCurrency(projectCost);

    resultEligibleCost.textContent =
        formatCurrency(eligibleCost);

    resultRate.textContent =
        rate + "%";

    resultAssistance.textContent =
        formatCurrency(assistance);

    resultContribution.textContent =
        formatCurrency(contribution);


    /* ---------------------------------------------
       SHOW RESULT
    --------------------------------------------- */

    resultSection.style.display = "block";


    /* ---------------------------------------------
       CEILING MESSAGE
    --------------------------------------------- */

    updateCeilingMessage(
        projectCost,
        activity.ceiling
    );


    /* ---------------------------------------------
       DOCUMENT CHECKLIST
    --------------------------------------------- */

    updateDocuments();


    /* ---------------------------------------------
       UPDATE PRINT DATA
    --------------------------------------------- */

    updatePrintData(
        category,
        activity,
        projectCost,
        eligibleCost,
        rate,
        assistance,
        contribution
    );


    /* ---------------------------------------------
       SCROLL TO RESULT
    --------------------------------------------- */

    setTimeout(function() {

        resultSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }, 100);

}


/* =====================================================
   10. UPDATE PRINT DATA
===================================================== */

function updatePrintData(
    category,
    activity,
    projectCost,
    eligibleCost,
    rate,
    assistance,
    contribution
) {

    const estimateId =
        generateEstimateId();


    const generatedDate =
        new Date().toLocaleString("en-IN", {
            dateStyle: "medium",
            timeStyle: "short"
        });


    /* ---------------------------------------------
       Print header information
    --------------------------------------------- */

    if (printEstimateId) {

        printEstimateId.textContent =
            estimateId;

    }


    if (printGeneratedDate) {

        printGeneratedDate.textContent =
            generatedDate;

    }


    /* ---------------------------------------------
       Print calculator information
    --------------------------------------------- */

    if (printCategory) {

        printCategory.textContent =
            category.name;

    }


    if (printActivity) {

        printActivity.textContent =
            activity.name;

    }


    if (printProjectCost) {

        printProjectCost.textContent =
            formatCurrency(projectCost);

    }


    if (printEligibleCost) {

        printEligibleCost.textContent =
            formatCurrency(eligibleCost);

    }


    if (printRate) {

        printRate.textContent =
            rate + "%";

    }


    if (printAssistance) {

        printAssistance.textContent =
            formatCurrency(assistance);

    }


    if (printContribution) {

        printContribution.textContent =
            formatCurrency(contribution);

    }


    /* ---------------------------------------------
       Print documents
    --------------------------------------------- */

    updatePrintDocuments(
        category,
        activity
    );

}


/* =====================================================
   11. GENERATE ESTIMATE ID
===================================================== */

function generateEstimateId() {

    const now = new Date();

    const year =
        now.getFullYear();

    const month =
        String(now.getMonth() + 1)
            .padStart(2, "0");

    const day =
        String(now.getDate())
            .padStart(2, "0");

    const randomNumber =
        Math.floor(
            1000 + Math.random() * 9000
        );


    return (
        "FA-" +
        year +
        month +
        day +
        "-" +
        randomNumber
    );

}


/* =====================================================
   UPDATE PRINT DOCUMENTS
   PRESERVES SELECTED CHECKBOXES
===================================================== */

function updatePrintDocuments(
    category,
    activity
) {

    if (!printDocuments) {
        return;
    }


    /* ---------------------------------------------
       GET CURRENTLY SELECTED DOCUMENTS
    --------------------------------------------- */

    const checkedDocuments = new Set();

    if (documentsList) {

        const checkboxes =
            documentsList.querySelectorAll(
                'input[type="checkbox"]'
            );

        checkboxes.forEach(function(checkbox) {

            if (checkbox.checked) {

                const label =
                    checkbox.closest("label");

                if (label) {

                    const text =
                        label.querySelector("span");

                    if (text) {

                        checkedDocuments.add(
                            text.textContent.trim()
                        );

                    }

                }

            }

        });

    }


    /* ---------------------------------------------
       GET ACTIVITY DOCUMENTS
    --------------------------------------------- */

    let documents = [...activity.documents];


    /* ---------------------------------------------
       SC / ST DOCUMENT
    --------------------------------------------- */

    if (category.name === "SC / ST") {

        documents.push(
            "SC / ST Certificate"
        );

    }


    /* ---------------------------------------------
       WOMEN DOCUMENT
    --------------------------------------------- */

    if (category.name === "Women") {

        documents.push(
            "Women Applicant Supporting Documents, where applicable"
        );

    }


    /* ---------------------------------------------
       REMOVE DUPLICATES
    --------------------------------------------- */

    documents = [...new Set(documents)];


    /* ---------------------------------------------
       CLEAR OLD PRINT DOCUMENTS
    --------------------------------------------- */

    printDocuments.innerHTML = "";


    /* ---------------------------------------------
       CREATE PRINT CHECKLIST
    --------------------------------------------- */

    documents.forEach(function(documentName) {

        const paragraph =
            document.createElement("p");


        const isChecked =
            checkedDocuments.has(documentName);


        paragraph.textContent =
            (isChecked ? "☑ " : "☐ ") +
            documentName;


        printDocuments.appendChild(
            paragraph
        );

    });

}
















































/* =====================================================
   13. PRINT ESTIMATE
===================================================== */

function printEstimate() {

    /* ---------------------------------------------
       Check if calculator is completed
    --------------------------------------------- */

    if (
        !categorySelect.value ||
        !activitySelect.value ||
        !projectCostInput.value
    ) {

        alert(
            "Please calculate your assistance estimate first."
        );

        return;
    }


    /* ---------------------------------------------
       Get current data
    --------------------------------------------- */

    const category =
        getSelectedCategory();

    const activity =
        getSelectedActivity();

    const projectCost =
        Number(projectCostInput.value);


    /* ---------------------------------------------
       Calculate eligible cost
    --------------------------------------------- */

    let eligibleCost =
        projectCost;

    if (projectCost > activity.ceiling) {

        eligibleCost =
            activity.ceiling;

    }


    /* ---------------------------------------------
       Calculate rate
    --------------------------------------------- */

    const rate =
        category.rate;


    /* ---------------------------------------------
       Calculate assistance
    --------------------------------------------- */

    const assistance =
        eligibleCost * (rate / 100);


    /* ---------------------------------------------
       Calculate contribution
    --------------------------------------------- */

    const contribution =
        projectCost - assistance;


    /* ---------------------------------------------
       Update print information
    --------------------------------------------- */

    updatePrintData(
        category,
        activity,
        projectCost,
        eligibleCost,
        rate,
        assistance,
        contribution
    );


    /* ---------------------------------------------
       Open print dialog
    --------------------------------------------- */

    window.print();

}


/* =====================================================
   14. CALCULATE BUTTON EVENT
===================================================== */

if (calculateBtn) {

    calculateBtn.addEventListener(
        "click",
        calculateAssistance
    );

}


/* =====================================================
   15. CATEGORY CHANGE EVENT
===================================================== */

if (categorySelect) {

    categorySelect.addEventListener(
        "change",
        updateDocuments
    );

}


/* =====================================================
   16. ACTIVITY CHANGE EVENT
===================================================== */

if (activitySelect) {

    activitySelect.addEventListener(
        "change",
        updateDocuments
    );

}


/* =====================================================
   17. ENTER KEY SUPPORT
===================================================== */

if (projectCostInput) {

    projectCostInput.addEventListener(
        "keydown",
        function(event) {

            if (event.key === "Enter") {

                calculateAssistance();

            }

        }
    );

}


/* =====================================================
   18. INITIAL DOCUMENT STATE
===================================================== */

updateDocuments();


/* =====================================================
   19. FINAL LOAD MESSAGE
===================================================== */

console.log(
    "🐟 FishAssist V4 - JavaScript loaded successfully."
);

/* =====================================================
   V5 - RESET CALCULATOR
===================================================== */

function resetCalculator() {

    /* ---------------------------------------------
       RESET CATEGORY
    --------------------------------------------- */

    if (categorySelect) {
        categorySelect.value = "";
    }


    /* ---------------------------------------------
       RESET ACTIVITY
    --------------------------------------------- */

    if (activitySelect) {
        activitySelect.value = "";
    }


    /* ---------------------------------------------
       RESET PROJECT COST
    --------------------------------------------- */

    if (projectCostInput) {
        projectCostInput.value = "";
    }


    /* ---------------------------------------------
       HIDE RESULT
    --------------------------------------------- */

    if (resultSection) {
        resultSection.style.display = "none";
    }


    /* ---------------------------------------------
       RESET RESULT VALUES
    --------------------------------------------- */

    if (resultCategory) {
        resultCategory.textContent = "-";
    }

    if (resultActivity) {
        resultActivity.textContent = "-";
    }

    if (resultProjectCost) {
        resultProjectCost.textContent = "₹0";
    }

    if (resultEligibleCost) {
        resultEligibleCost.textContent = "₹0";
    }

    if (resultRate) {
        resultRate.textContent = "0%";
    }

    if (resultAssistance) {
        resultAssistance.textContent = "₹0";
    }

    if (resultContribution) {
        resultContribution.textContent = "₹0";
    }


    /* ---------------------------------------------
       RESET CEILING CHECK
    --------------------------------------------- */

    if (ceilingCheck) {

        ceilingCheck.textContent =
            "Project cost is within the applicable activity ceiling.";

    }


    /* ---------------------------------------------
       RESET DOCUMENT CHECKLIST
    --------------------------------------------- */

    if (documentsList) {

        documentsList.innerHTML = `
            <div class="documents-placeholder">
                Select your category and activity above
                to view the preliminary document checklist.
            </div>
        `;

    }


    /* ---------------------------------------------
       RESET PRINT DATA
    --------------------------------------------- */

    if (printEstimateId) {
        printEstimateId.textContent = "-";
    }

    if (printGeneratedDate) {
        printGeneratedDate.textContent = "-";
    }

    if (printCategory) {
        printCategory.textContent = "-";
    }

    if (printActivity) {
        printActivity.textContent = "-";
    }

    if (printProjectCost) {
        printProjectCost.textContent = "₹0";
    }

    if (printEligibleCost) {
        printEligibleCost.textContent = "₹0";
    }

    if (printRate) {
        printRate.textContent = "0%";
    }

    if (printAssistance) {
        printAssistance.textContent = "₹0";
    }

    if (printContribution) {
        printContribution.textContent = "₹0";
    }


    /* ---------------------------------------------
       CLEAR PRINT DOCUMENTS
    --------------------------------------------- */

    if (printDocuments) {

        printDocuments.innerHTML = "";

    }


    /* ---------------------------------------------
       SCROLL BACK TO CALCULATOR
    --------------------------------------------- */

    if (categorySelect) {

        categorySelect.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }


    /* ---------------------------------------------
       CONFIRM RESET
    --------------------------------------------- */

    console.log(
        "🐟 FishAssist V5 - Calculator reset successfully."
    );

}