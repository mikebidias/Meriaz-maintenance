document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('maintenance-form');
    const btn = form.querySelector('.btn-submit');

    form.addEventListener('submit', function (event) {
        event.preventDefault();

        const payload = {
            name: form.name.value.trim(),
            phone: form.phone.value.trim(),
            email: form.email.value.trim(),
            company: form.company.value.trim(),
            need: form.need.value,
            budget: form.budget.value,
            timestamp: new Date().toISOString()
        };

        // ⚠️ Remplace cette URL par celle de ton Google Apps Script
        const GOOGLE_SHEET_URL = 'https://script.google.com/macros/s/AKfycbxMFoIHq3cj3Crpd1d7hFVtfuAj0M2OxTo6tzIcDnzg6oa88Ly_MPG3-Z4rWFHrQmUj/exec';

        btn.textContent = 'Envoi en cours...';
        btn.disabled = true;
        btn.style.background = '#c97702'; // orange plus foncé

        fetch(GOOGLE_SHEET_URL, {
            method: 'POST',
            mode: 'no-cors',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: new URLSearchParams(payload).toString()
        })
        .then(() => {
            btn.textContent = '✅ Inscription réussie !';
            btn.style.background = '#10b981'; // vert succès
            form.reset();
            setTimeout(() => {
                btn.textContent = 'Être notifié de la réouverture';
                btn.style.background = 'rgb(237, 139, 0)';
                btn.disabled = false;
            }, 4000);
        })
        .catch(() => {
            btn.textContent = '⚠️ Erreur réseau, réessayez';
            btn.style.background = '#dc2626'; // rouge
            btn.disabled = false;
            setTimeout(() => {
                btn.textContent = 'Être notifié de la réouverture';
                btn.style.background = 'rgb(237, 139, 0)';
            }, 3000);
        });
    });
});