import React from "react";

export default function About() {
  return (
    <section className="flex flex-col justify-center items-center w-screen py-[85px] gap-[85px]">
      <div className="flex flex-col gap-[27px] justify-between w-full max-w-[400px] lg:max-w-[850px] xl:max-w-[1224px] items-center xl:flex-row">
        <div className="text-[#075E34] flex flex-col gap-[27px] text-center xl:text-left max-w-[670px]">
          <h2 className="text-6xl/[110%] font-bold">Mengapa Memilih Kami</h2>
          <p className="text-[25px]/[100%] font-medium">
            SDIT Cahaya Sunnah menjadikan pembelajaran Al-Qur’an sebagai jantung
            pendidikan melalui program Tahfidz dan Tahsin yang terintegrasi,
            kami membentuk generasi yang Qur’ani dan berakhlak mulia. Kami
            menanamkan visi islami sempurna dengan pendekatan salafus shalih,
            dilengkapi kurikulum umum dan diniyah, untuk mencetak anak shalih
            yang cerdas, mandiri, dan berkarakter
          </p>
        </div>
        <img
          src="/About.png"
          alt=""
          className="w-full h-[340px] object-cover rounded-[10px]"
        />
      </div>
      <div className="bg-[#075E34] px-[30px] py-[50px] flex flex-col gap-[90px] justify-between w-full max-w-[400px] lg:max-w-[850px] xl:max-w-[1224px] items-center xl:flex-row text-center rounded-[10px]">
        <div className="flex flex-col gap-[40px] max-w-[329px] lg:max-w-[600px] text-white">
          <h2 className="text-6xl/[110%] font-semibold">Visi</h2>
          <p className="text-[20px]/[100%] font-medium max-w-[329px] lg:max-w-[600px]">
            SDIT Cahaya Sunnah berkomitmen mencetak generasi berakhlak mulia,
            berlandaskan ajaran Islam, serta siap bersaing di era modern tanpa
            meninggalkan nilai-nilai agama.
          </p>
        </div>
        <div className="flex flex-col gap-[40px] max-w-[329px] lg:max-w-[600px] text-white">
          <h2 className="text-6xl/[110%] font-semibold">Karakter</h2>
          <p className="text-[20px]/[100%] font-medium max-w-[329px] lg:max-w-[600px]">
            SDIT Cahaya Sunnah tidak hanya memberi ilmu, tetapi juga membentuk
            karakter islami dengan menanamkan akhlak mulia agar siswa menjadi
            pribadi yang bermanfaat bagi masyarakat.
          </p>
        </div>
        <div className="flex flex-col gap-[40px] max-w-[329px] lg:max-w-[600px] text-white">
          <h2 className="text-6xl/[110%] font-semibold">Innovasi</h2>
          <p className="text-[20px]/[100%] font-medium max-w-[329px] lg:max-w-[600px]">
            SDIT Cahaya Sunnah menggabungkan nilai agama dengan teknologi dan
            metode modern untuk memperkaya proses belajar siswa.
          </p>
        </div>
      </div>
    </section>
  );
}
