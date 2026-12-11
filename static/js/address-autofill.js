document.addEventListener('DOMContentLoaded', function() {
    const regionSelect = document.getElementById('region');
    const provinceSelect = document.getElementById('province');
    const citySelect = document.getElementById('city');
    const barangaySelect = document.getElementById('barangay');
    const addressDetails = document.getElementById('address_details');

    function populateSelect(select, items, placeholder) {
        select.innerHTML = `<option value="">${placeholder}</option>`;
        items.forEach(item => {
            const opt = document.createElement('option');
            opt.value = item.code || item;
            opt.textContent = item.name || item;
            select.appendChild(opt);
        });
        select.disabled = false;
    }

    // Load regions
    fetch('/static/json/region.json').then(r => r.json()).then(regions => {
        regionSelect.innerHTML = '<option value="">Select Region</option>';
        regions.forEach(region => {
            const opt = document.createElement('option');
            opt.value = region.region_code;
            opt.textContent = region.region_name;
            regionSelect.appendChild(opt);
        });
        regionSelect.disabled = false;
    });

    regionSelect && regionSelect.addEventListener('change', function() {
        provinceSelect.disabled = true; citySelect.disabled = true; barangaySelect.disabled = true;
        provinceSelect.innerHTML = citySelect.innerHTML = barangaySelect.innerHTML = '';
        if (!this.value) return;
        fetch('/static/json/province.json').then(r => r.json()).then(provinces => {
            const filtered = provinces.filter(p => p.region_code === this.value);
            provinceSelect.innerHTML = '<option value="">Select Province</option>';
            filtered.forEach(prov => {
                const opt = document.createElement('option');
                opt.value = prov.province_code;
                opt.textContent = prov.province_name;
                provinceSelect.appendChild(opt);
            });
            provinceSelect.disabled = false;
        });
    });
    provinceSelect && provinceSelect.addEventListener('change', function() {
        citySelect.disabled = true; barangaySelect.disabled = true;
        citySelect.innerHTML = barangaySelect.innerHTML = '';
        if (!this.value) return;
        fetch('/static/json/city.json').then(r => r.json()).then(cities => {
            const filtered = cities.filter(c => c.province_code === this.value);
            citySelect.innerHTML = '<option value="">Select City/Municipality</option>';
            filtered.forEach(city => {
                const opt = document.createElement('option');
                opt.value = city.city_code;
                opt.textContent = city.city_name;
                citySelect.appendChild(opt);
            });
            citySelect.disabled = false;
        });
    });
    citySelect && citySelect.addEventListener('change', function() {
        barangaySelect.disabled = true;
        barangaySelect.innerHTML = '';
        if (!this.value) return;
        fetch(`/api/barangays?city_code=${this.value}`)
            .then(r => r.json())
            .then(barangays => {
                barangaySelect.innerHTML = '<option value="">Select Barangay</option>';
                barangays.forEach(barangay => {
                    const opt = document.createElement('option');
                    opt.value = barangay.brgy_code;
                    opt.textContent = barangay.brgy_name;
                    barangaySelect.appendChild(opt);
                });
                barangaySelect.disabled = false;
            });
    });
    barangaySelect && barangaySelect.addEventListener('change', function() {
        // Optionally do something on barangay select
    });

    // Autofill from user info if logged in
    fetch('/api/user_info')
        .then(response => response.json())
        .then(data => {
            if (data.logged_in && data.address) {
                // Try to parse address into region, province, city, barangay, details
                // This requires the address to be saved in a structured way
                // For now, leave as manual selection for usability
            }
        });
}); 