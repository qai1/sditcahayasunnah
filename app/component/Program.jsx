import React from "react";

export default function Program() {
  return (
    <section className="text-white flex flex-col justify-center items-center w-screen py-[85px] gap-[85px]">
      <div className="bg-[#075E34] px-[30px] py-[50px] flex flex-col gap-[90px] justify-between w-full max-w-[400px] lg:max-w-[850px] xl:max-w-[1224px] items-center text-center rounded-[10px]">
        <h2 className="text-6xl/[110%] font-bold">Program Unggulan</h2>
        <div className="flex flex-col gap-[40px] max-w-[329px] lg:max-w-[600px] text-white">
          <h2 className="text-6xl/[110%] font-semibold">Tahfidz & Tahsin</h2>
          <p className="text-[20px]/[100%] font-medium max-w-[329px] lg:max-w-[600px]">
            SDIT Cahaya Sunnah berkomitmen mencetak generasi berakhlak mulia,
            berlandaskan ajaran Islam, serta siap bersaing di era modern tanpa
            meninggalkan nilai-nilai agama.
          </p>
        </div>
        <div className="flex flex-col gap-[40px] max-w-[329px] lg:max-w-[600px] text-white">
          <h2 className="text-6xl/[110%] font-semibold">
            B. Arab & Hafalan Hadits
          </h2>
          <p className="text-[20px]/[100%] font-medium max-w-[329px] lg:max-w-[600px]">
            SDIT Cahaya Sunnah membekali siswa dengan Bahasa Arab Dasar untuk
            memahami Al-Qur’an serta Hafalan Hadits agar dapat diingat,
            dipahami, dan diamalkan sehari-hari.
          </p>
        </div>
      </div>
    </section>
  );
}
