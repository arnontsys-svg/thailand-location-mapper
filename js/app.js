// Initialize map
let map = L.map('map').setView([13.7563, 100.5018], 6);
let marker = null;

// Add map tiles
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors',
    maxZoom: 19
}).addTo(map);

// Get DOM elements
const provinceSelect = document.getElementById('province');
const districtSelect = document.getElementById('district');
const subdistrictSelect = document.getElementById('subdistrict');
const infoBox = document.getElementById('infoBox');
const copyButton = document.getElementById('copyButton');

// Load provinces on page load
window.addEventListener('DOMContentLoaded', () => {
    loadProvinces();
});

// Load provinces
function loadProvinces() {
    if (typeof ThailandData !== 'undefined' && ThailandData.provinces) {
        ThailandData.provinces.forEach(province => {
            const option = document.createElement('option');
            option.value = province.id;
            option.textContent = province.name;
            option.dataset.lat = province.lat;
            option.dataset.lng = province.lng;
            provinceSelect.appendChild(option);
        });
    }
}

// Province change event
provinceSelect.addEventListener('change', (e) => {
    districtSelect.innerHTML = '<option value="">-- เลือกอำเภอ --</option>';
    subdistrictSelect.innerHTML = '<option value="">-- เลือกตำบล --</option>';
    districtSelect.disabled = true;
    subdistrictSelect.disabled = true;
    infoBox.style.display = 'none';

    if (e.target.value) {
        const province = ThailandData.provinces.find(p => p.id == e.target.value);
        if (province && province.districts) {
            province.districts.forEach(district => {
                const option = document.createElement('option');
                option.value = district.id;
                option.textContent = district.name;
                option.dataset.lat = district.lat;
                option.dataset.lng = district.lng;
                districtSelect.appendChild(option);
            });
            districtSelect.disabled = false;
        }
        // Zoom to province
        map.setView([province.lat, province.lng], 8);
    }
});

// District change event
districtSelect.addEventListener('change', (e) => {
    subdistrictSelect.innerHTML = '<option value="">-- เลือกตำบล --</option>';
    subdistrictSelect.disabled = true;
    infoBox.style.display = 'none';

    if (e.target.value) {
        const provinceId = provinceSelect.value;
        const province = ThailandData.provinces.find(p => p.id == provinceId);
        const district = province.districts.find(d => d.id == e.target.value);
        
        if (district && district.subdistricts) {
            district.subdistricts.forEach(subdistrict => {
                const option = document.createElement('option');
                option.value = subdistrict.id;
                option.textContent = subdistrict.name;
                option.dataset.lat = subdistrict.lat;
                option.dataset.lng = subdistrict.lng;
                subdistrictSelect.appendChild(option);
            });
            subdistrictSelect.disabled = false;
        }
        // Zoom to district
        map.setView([district.lat, district.lng], 10);
    }
});

// Subdistrict change event
subdistrictSelect.addEventListener('change', (e) => {
    if (e.target.value) {
        const provinceId = provinceSelect.value;
        const districtId = districtSelect.value;
        const province = ThailandData.provinces.find(p => p.id == provinceId);
        const district = province.districts.find(d => d.id == districtId);
        const subdistrict = district.subdistricts.find(s => s.id == e.target.value);

        if (subdistrict) {
            // Update info box
            document.getElementById('infoProvince').textContent = province.name;
            document.getElementById('infoDistrict').textContent = district.name;
            document.getElementById('infoSubdistrict').textContent = subdistrict.name;
            document.getElementById('infoLat').textContent = subdistrict.lat;
            document.getElementById('infoLng').textContent = subdistrict.lng;
            infoBox.style.display = 'block';

            // Update map marker
            const lat = parseFloat(subdistrict.lat);
            const lng = parseFloat(subdistrict.lng);
            
            if (marker) {
                map.removeLayer(marker);
            }
            
            marker = L.marker([lat, lng]).addTo(map);
            marker.bindPopup(`
                <strong>${subdistrict.name}</strong><br>
                อำเภอ: ${district.name}<br>
                จังหวัด: ${province.name}<br>
                <br>
                📍 ${lat}, ${lng}
            `).openPopup();
            
            map.setView([lat, lng], 13);
        }
    } else {
        infoBox.style.display = 'none';
        if (marker) {
            map.removeLayer(marker);
        }
    }
});

// Copy coordinates to clipboard
copyButton.addEventListener('click', () => {
    const lat = document.getElementById('infoLat').textContent;
    const lng = document.getElementById('infoLng').textContent;
    const text = `${lat}, ${lng}`;
    
    navigator.clipboard.writeText(text).then(() => {
        const originalText = copyButton.textContent;
        copyButton.textContent = '✓ คัดลอกแล้ว!';
        setTimeout(() => {
            copyButton.textContent = originalText;
        }, 2000);
    });
});