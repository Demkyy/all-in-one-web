(function () {
    const calcType = document.getElementById("calcType");
    const calcDocs = document.getElementById("calcDocs");
    const calcEmployees = document.getElementById("calcEmployees");
    const docsVal = document.getElementById("docsVal");
    const employeesVal = document.getElementById("employeesVal");
    const startPrice = document.getElementById("startPrice");
    const corePrice = document.getElementById("corePrice");
    const growthPrice = document.getElementById("growthPrice");

    const form = document.getElementById("leadForm");
    const formMessage = document.getElementById("formMessage");

    const formatCurrency = function (value) {
        return Math.round(value).toLocaleString("sk-SK") + " EUR";
    };

    const recalculate = function () {
        if (!calcType || !calcDocs || !calcEmployees) {
            return;
        }

        const docs = Number(calcDocs.value);
        const employees = Number(calcEmployees.value);
        const coef = calcType.value === "sro" ? 1.12 : 1;

        if (docsVal) {
            docsVal.textContent = String(docs);
        }
        if (employeesVal) {
            employeesVal.textContent = String(employees);
        }

        const start = (95 + docs * 0.32 + employees * 14) * coef;
        const core = start + (165 + docs * 0.12);
        const growth = core + (290 + employees * 8);

        if (startPrice) {
            startPrice.textContent = formatCurrency(start);
        }
        if (corePrice) {
            corePrice.textContent = formatCurrency(core);
        }
        if (growthPrice) {
            growthPrice.textContent = formatCurrency(growth);
        }
    };

    [calcType, calcDocs, calcEmployees].forEach(function (element) {
        if (!element) {
            return;
        }

        element.addEventListener("input", recalculate);
        element.addEventListener("change", recalculate);
    });
    recalculate();

    const setMessage = function (text, state) {
        if (!formMessage) {
            return;
        }

        formMessage.textContent = text;
        formMessage.classList.remove("is-ok", "is-error");
        if (state) {
            formMessage.classList.add(state);
        }
    };

    if (!form) {
        return;
    }

    const sourceUrlField = form.querySelector("input[name='_url']");
    if (sourceUrlField) {
        sourceUrlField.value = window.location.href;
    }

    form.addEventListener("submit", async function (event) {
        event.preventDefault();

        const requiredFields = form.querySelectorAll("[required]");
        let hasError = false;

        requiredFields.forEach(function (field) {
            if (!field.checkValidity()) {
                hasError = true;
                field.reportValidity();
            }
        });

        if (hasError) {
            setMessage("Skontrolujte povinne polia formulara.", "is-error");
            return;
        }

        const submitButton = form.querySelector("button[type='submit']");
        if (!submitButton) {
            return;
        }

        submitButton.disabled = true;
        submitButton.textContent = "Odosielam...";
        setMessage("");

        try {
            const ajaxAction = form.dataset.ajaxAction || form.action;
            const response = await fetch(ajaxAction, {
                method: "POST",
                body: new FormData(form),
                headers: {
                    Accept: "application/json",
                },
            });

            const contentType = response.headers.get("content-type") || "";
            const data = contentType.includes("application/json") ? await response.json() : {};

            if (!response.ok || data.error) {
                throw new Error(data.message || data.error || "Nepodarilo sa odoslat formular.");
            }

            form.reset();
            if (sourceUrlField) {
                sourceUrlField.value = window.location.href;
            }
            recalculate();
            setMessage(data.message || "Dopyt bol odoslany. Ozveme sa vam co najskor.", "is-ok");
        } catch (error) {
            const message = error instanceof Error ? error.message : "Nastala chyba pri odoslani formulara.";
            setMessage(message, "is-error");
        } finally {
            submitButton.disabled = false;
            submitButton.textContent = "Odoslat dopyt";
        }
    });
})();
