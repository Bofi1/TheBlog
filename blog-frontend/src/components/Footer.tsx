import { Galindo, Montserrat } from "next/font/google";

const galindo = Galindo({
  weight: "400",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  subsets: ["latin"],
});

export default function Footer() {
  return (
    <div className=" bg-white px-20 py-20 w-full flex flex-col justify-start gap-10 border-t-2 border-gray-200 mt-20">
      <div className="flex gap-10 text-black text-[10px] flex-wrap-reverse xl:gap-20 md:gap-15">
        <div className="grid ">
          <p
            className={`${galindo.className} font-semibold text-md text-black text-sm`}
          >
            TheBlog
          </p>
          <p className="text-[10px] text-gray-400 max-w-70">
            Notas, historias y reflexiones sobre cosas de interes: relojes,
            cine, anime y todo lo demas
          </p>
        </div>

        <div className="">
          <p className="text-[10px] font-bold mb-2">EXPLORAR</p>
          <div className="grid gap-2">
            <p>Inicio</p>
            <p>Articulos recientes</p>
            <p>Sobre mi</p>
            <p>Archivo</p>
          </div>
        </div>
        <div className="">
          <p className="text-[10px] font-bold mb-2">TEMAS</p>
          <div className="grid gap-2">
            <p>Relojes</p>
            <p>Anime y cine</p>
            <p>Reflexiones</p>
            <p>Recomendaciones</p>
          </div>
        </div>
        <div className="">
          <p className="text-[10px] font-bold mb-2">BOLETIN</p>
          <div className="grid gap-2">
            <p className="text-gray-400 text-[10px] max-w-60 py-2">
              Articulos nuevos directo a tu correo
            </p>
            <div className="border-b-2 pb-2 border-black flex">
              <input
                className="px-2 outline-none"
                type="text"
                placeholder="tu@correo.com"
              />
              <button className="font-bold text-[10px]">SUSCRIBIRME</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
