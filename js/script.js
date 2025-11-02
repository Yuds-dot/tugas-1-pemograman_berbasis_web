/* ========================================================================= */
/* for index.html */
if (window.location.pathname === '/index.html') {
    const loginFormEmail = document.getElementById('form-email');
    const loginFormpassword = document.getElementById('form-password');
    const loginButton = document.getElementById('login-button');
    
    const popUp = document.getElementById('pop-up');
    const popUpDaftar = document.getElementById('pop-up-daftar');
    const popUpLupa = document.getElementById('pop-up-lupa');
    
    loginButton.addEventListener('click', function(event) {
        event.preventDefault();
        console.log('on submit', loginFormEmail.value, loginFormpassword.value);
    
        const email = loginFormEmail.value;
        const password = loginFormpassword.value;
    
        if (!email || !password) {
            alert('Mohon isi email dan password');
            return;
        }
        
        const account = dataPengguna.find(dt => dt.email == email);
    
        if (!account) {
            alert('Data tidak ditemukan, mohon masukan email terdaftar');
            return;
        } else if (account.password !== password) {
            alert('Password salah');
            return;
        }
    
        window.location.href = '/dashboard.html';
    })
    
    function showPopUp(mode) {
        popUp.style.display = 'flex';
        if (mode == 'daftar') {
            popUpLupa.style.display = 'none';
            popUpDaftar.style.display = 'flex';
        } else {
            popUpDaftar.style.display = 'none';
            popUpLupa.style.display = 'flex';
        }
    }
    
    function closePopUp() {
        popUp.style.display = 'none';
        popUpDaftar.style.display = 'none';
        popUpLupa.style.display = 'none';
    }
    
    // When the user clicks anywhere outside of the modal, close it
    window.onclick = function(event) {
        if (event.target == popUp) {
            popUp.style.display = "none";
        }
    }
}

/* ========================================================================= */
/* for dashboard.html */
if (window.location.pathname === '/dashboard.html') {
    const greetingBox = document.getElementById('greeting-box');
    const date = new Date();
    const hour = date.getHours();
    
    let textTime = '';
    if (hour > 4 && hour < 11) {
        textTime = 'Pagi';
    } else if (hour >= 11 && hour < 15) {
        textTime = 'Siang';
    } else if (hour >= 15 && hour < 19) {
        textTime = 'Sore'
    } else {
        textTime = 'Malam';
    }
    
    greetingBox.innerText = textTime;
}

/* ========================================================================= */
/* for tracking.html */
if (window.location.pathname === '/tracking.html') {
    const trackingNumberInput = document.getElementById('tracking-number');
    const trackingDataBox = document.getElementById('tracking-data-box');
    const trackingDataBoxLeft = document.getElementById('tracking-data-box-left');
    const trackingRouteList = document.getElementById('tracking-route-list');
    
    function onTracking() {
        const trackingNumber = trackingNumberInput.value;
    
        if (!trackingNumber) {
            alert('Mohon Isi Tracking Number');
            return;
        }
    
        const trackingRecord = dataTracking[trackingNumber];
    
        if (!trackingRecord) {
            alert('Tracking Number Tidak Ditemukan');
            return;
        }
    
        trackingDataBox.style.display = 'flex';
        trackingDataBoxLeft.innerHTML = `
            <div style="display: flex; justify-content: space-between;">
                <div style="font-size: 16px;">
                    ${trackingRecord.nama} <br>
                    ${trackingRecord.nomorDO}
                </div>
                <div style="font-size: 12px;">${trackingRecord.tanggalKirim}</div>
            </div>
            <div style="font-size: 12px">
                Status: ${trackingRecord.status} <br>
                Ekspedisi: ${trackingRecord.ekspedisi} <br>
                Nomor Paket: ${trackingRecord.paket} <br>
                Biaya: ${trackingRecord.total} <br>
            </div>
        `
    
        const routeLength = trackingRecord.perjalanan.length;
        trackingRouteList.innerHTML = '';
        for (const routeIndex in trackingRecord.perjalanan) {
            const route = trackingRecord.perjalanan[routeIndex];
            const isLastRoute = routeIndex == (routeLength -  1);
            trackingRouteList.innerHTML += `
                <div class="tracking-route" style="border-left: 4px solid ${isLastRoute ? 'white' : 'rgb(247, 247, 149)'}; ">
                    <div class="tracking-route-dot"></div>
                    <p style="margin: 0;">
                        ${route.keterangan}
                    </p>
                    <span style="font-size: 12px; display: block; margin-top: 4px;">${route.waktu}</span>
                </div>
            `
        }
    }
}

/* ========================================================================= */
/* for stok.html */
if (window.location.pathname === '/stok.html') {
    const bookListBox = document.getElementById('book-list-box');

    bookListBox.innerHTML = '';
    for (const book of dataBahanAjar) {
        bookListBox.innerHTML += `
            <div class="book-list-record">
                <img src="/assets/${book.cover}" alt="${book.namaBarang}">
                <div class="book-list-record-detail">
                    <div>
                        <h3 class="book-list-record-detail-title">
                            Kode Lokasi
                        </h3>
                        <input type="text" value="${book.kodeLokasi}" class="book-list-record-detail-input">
                    </div>
                    <div>
                        <h3 class="book-list-record-detail-title">
                            Kode Barang
                        </h3>
                        <input type="text" value="${book.kodeBarang}" class="book-list-record-detail-input">
                    </div>
                    <div>
                        <h3 class="book-list-record-detail-title">
                            Nama Barang
                        </h3>
                        <input type="text" value="${book.namaBarang}" class="book-list-record-detail-input">
                    </div>
                    <div>
                        <h3 class="book-list-record-detail-title">
                            Jenis Barang
                        </h3>
                        <input type="text" value="${book.jenisBarang}" class="book-list-record-detail-input">
                    </div>
                    <div>
                        <h3 class="book-list-record-detail-title">
                            Edisi
                        </h3>
                        <input type="text" value="${book.edisi}" class="book-list-record-detail-input">
                    </div>
                    <div>
                        <h3 class="book-list-record-detail-title">
                            Stok
                        </h3>
                        <input type="text" value="${book.stok}" class="book-list-record-detail-input">
                    </div>
                </div>
            </div>
        `;
    }

    function addStock() {
        bookListBox.innerHTML += `
            <div class="book-list-record">
                <div class="book-list-record-empty-img">
                    <span>Pilih Gambar</span>
                    <button class="add-stock-button">Pilih</button>
                </div>
                <div class="book-list-record-detail">
                    <div>
                        <h3 class="book-list-record-detail-title">
                            Kode Lokasi
                        </h3>
                        <input type="text" value="" class="book-list-record-detail-input">
                    </div>
                    <div>
                        <h3 class="book-list-record-detail-title">
                            Kode Barang
                        </h3>
                        <input type="text" value="" class="book-list-record-detail-input">
                    </div>
                    <div>
                        <h3 class="book-list-record-detail-title">
                            Nama Barang
                        </h3>
                        <input type="text" value="" class="book-list-record-detail-input">
                    </div>
                    <div>
                        <h3 class="book-list-record-detail-title">
                            Jenis Barang
                        </h3>
                        <input type="text" value="" class="book-list-record-detail-input">
                    </div>
                    <div>
                        <h3 class="book-list-record-detail-title">
                            Edisi
                        </h3>
                        <input type="text" value="" class="book-list-record-detail-input">
                    </div>
                    <div>
                        <h3 class="book-list-record-detail-title">
                            Stok
                        </h3>
                        <input type="text" value="" class="book-list-record-detail-input">
                    </div>
                </div>
            </div>
        `
    }
}