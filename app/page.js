import About from "./component/About";
import Program from "./component/Program";

export default function home() {
  return (
    <main className="bg-white h-fit">
      <section className="text-white bg-[url(/bgHero.png)] flex flex-col gap-[90px] justify-center items-center max-h-[583px] h-screen bg-center bg-cover bg-no-repeat mt-23 px-5">
        <h1 className="text-[70px]/[85%] w-[420px] md:text-8xl/[85%] md:w-[750px] font-bold text-center">
          Sekolah Sunnah TERBAIK se-Cileungsi
        </h1>
        <div className="bg-[#075E34] p-[15px] text-[25px]/[85%] w-[150px] rounded-[10px] font-semibold text-center">
          <a href="">Daftar</a>
        </div>
      </section>
      <About />
      <Program />
    </main>
  );
}
