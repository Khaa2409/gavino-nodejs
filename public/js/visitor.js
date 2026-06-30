document.addEventListener("DOMContentLoaded", () => {

    const filterForm = document.getElementById("filterForm");
    const priceRange = document.getElementById("priceRange");
    const priceValue = document.getElementById("priceValue");

    if (priceRange && priceValue) {

        priceValue.textContent =
            Number(priceRange.value).toLocaleString("id-ID");

        priceRange.addEventListener("input", () => {

            priceValue.textContent =
                Number(priceRange.value).toLocaleString("id-ID");

        });

        priceRange.addEventListener("change", () => {

            filterForm.submit();

        });

    }

    const radios = document.querySelectorAll(
        'input[name="status"]'
    );

    radios.forEach(radio => {

        radio.addEventListener("change", () => {

            filterForm.submit();

        });

    });

});