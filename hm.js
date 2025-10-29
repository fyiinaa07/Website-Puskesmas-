let daftarKursi = [null, null, null, null, null];

function tampilkanPesan(pesan){
    console.log(pesan);
}

function cekKursiKosong(){
    let statusKursi = [];

    daftarKursi.forEach((kursi, index) => {
        let nomorKursi = index + 1;
        if(kursi === null){
            statusKursi.push(`Kursi ${nomorKursi}: undefined`);
        } else {
            statusKursi.push(`Kursi ${nomorKursi}: ${kursi}`);
        }
    });

    let apakahAdaKursiKosong = daftarKursi.some(kursi => kursi === null);

    if(!apakahAdaKursiKosong){
        tampilkanPesan("⚠️ [STATUS] Semua kursi terisi! Silahkan menunggu");
    } else {
        tampilkanPesan("[STATUS SEMUA KURSI]");
        statusKursi.forEach(kursi => tampilkanPesan(kursi)); //Dimatikan saat mau memakai yang dibawah
    }

    // {
    //     daftarKursi.map((kursi) => {
    //         if(kursi === null){
    //             statusKursi.push(`undefined`);
    //         } else {
    //             statusKursi.push(kursi);
    //         }
    //     })
    //     console.log(daftarKursi);
    // }
}

function pilihKursi(){
    let nama = document.getElementById(`namaPasien`).value;
    let kursi = Number(document.getElementById(`nomorKursi`).value);

    if(!nama || isNaN(kursi)){
        tampilkanPesan(`❌ Nama dan nomor kursi harus diisi!`);
        return;
    }
    if(kursi < 1 || kursi > 5){
        tampilkanPesan(`❌ Nomor kursi hanya sampai 5!`);
        return;
    }

    let indexKursi = kursi - 1;

    if(daftarKursi.includes(nama)){
        tampilkanPesan(`❌ Pasien ${nama} sudah terdaftar!`);
        return;
    }

    if(daftarKursi[indexKursi] !== null){
        tampilkanPesan(`❌ Kursi ${kursi} sudah terisi!`);
        return;
    }

    daftarKursi[indexKursi] = nama;
    tampilkanPesan(`✅ ${nama} berhasil didaftarkan di kursi ${kursi}`);
    cekKursiKosong();
}

function panggilPasien(){
    let nama_1 = document.getElementById(`panggil`).value;
    let indexKursi = daftarKursi.indexOf(nama_1);

    if(!nama_1){
        tampilkanPesan('❌ Masukkan nama pasien!');
        return;
    }
    if(indexKursi === -1){
        tampilkanPesan(`❌ ${nama_1} tidak ditemukan!`);
        return;
    }
    daftarKursi[indexKursi] = null;
    tampilkanPesan(`📢 Memanggil pasien ${nama_1} (Kursi ${indexKursi + 1})`);
    cekKursiKosong();
}
