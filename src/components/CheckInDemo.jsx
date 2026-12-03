import { useState } from "react";
import Icon from "./Icon";
import AnimatedNumber from "./AnimatedNumber";

function FakeQR({ size = 11 }) {
  const cells = [];
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const finder =
        (x < 3 && y < 3) || (x > size - 4 && y < 3) || (x < 3 && y > size - 4);
      const on = finder || (x * 7 + y * 13 + x * y) % 5 < 2;
      cells.push(
        <span
          key={`${x}-${y}`}
          className={on ? "bg-navy-900" : "bg-transparent"}
        />,
      );
    }
  }
  return (
    <div
      className="grid h-full w-full gap-0.5"
      style={{ gridTemplateColumns: `repeat(${size}, 1fr)` }}
    >
      {cells}
    </div>
  );
}

export default function CheckInDemo() {
  const [done, setDone] = useState(false);

  return (
    <div className="relative mx-auto w-full max-w-sm">
      <div
        className="absolute -inset-4 rounded-4xl bg-linear-to-br from-gold-400/30 to-navy-700/20 blur-2xl"
        aria-hidden="true"
      />

      {/* chip melayang */}
      <div className="absolute -left-3 top-12 z-10 hidden animate-float items-center gap-2 rounded-xl bg-white px-3 py-2 text-xs font-bold text-navy-900 shadow-xl sm:flex lg:-left-10">
        <span className="grid h-6 w-6 place-items-center rounded-full bg-emerald-500 text-white">
          <Icon name="check" className="h-4 w-4" />
        </span>{" "}
        QR Terverifikasi
      </div>
      <div className="absolute -right-3 bottom-24 z-10 hidden animate-float-delay items-center gap-2 rounded-xl bg-white px-3 py-2 text-xs font-bold text-navy-900 shadow-xl sm:flex lg:-right-8">
        <span className="grid h-6 w-6 place-items-center rounded-full bg-gold-400 text-navy-950">
          <Icon name="chart" className="h-4 w-4" />
        </span>{" "}
        Real-time
      </div>

      <div className="relative rounded-3xl bg-navy-900 p-4 shadow-2xl ring-1 ring-gold-500/40 sm:p-5">
        <div className="mb-4 flex items-center justify-between text-xs text-sky-100/80">
          <span className="font-semibold text-gold-300">Check-in Gate A</span>
          <span className="flex items-center gap-1.5">
            <i className="inline-block h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            Online
          </span>
        </div>

        <div className="rounded-2xl bg-white p-5 text-center sm:p-6">
          {!done ? (
            <div key="scan" className="animate-fade-up">
              <p className="mb-4 text-sm font-semibold text-navy-900">
                Scan QR Code untuk Check-in
              </p>
              <div className="relative mx-auto h-40 w-40 rounded-xl border-2 border-dashed border-navy-700/40 p-3 sm:h-44 sm:w-44">
                <FakeQR />
                <div className="scan-line absolute left-2 right-2 h-0.5 bg-gold-500 shadow-[0_0_10px_2px_rgba(201,162,39,0.7)]" />
              </div>
              <button
                onClick={() => setDone(true)}
                className="btn-shine mt-5 w-full rounded-xl bg-navy-900 py-3 font-semibold text-white hover:bg-navy-800"
              >
                Coba simulasi scan
              </button>
            </div>
          ) : (
            <div key="ok">
              <div className="mx-auto grid h-20 w-20 animate-pop place-items-center rounded-full bg-emerald-500 text-white">
                <Icon name="check" className="h-10 w-10" />
              </div>
              <div
                className="animate-fade-up"
                style={{ animationDelay: "200ms" }}
              >
                <p className="mt-4 text-lg font-extrabold text-navy-900">
                  Check-in berhasil
                </p>
                <p className="text-sm text-navy-800/70">
                  Selamat datang, Andini Putri
                </p>
                <p className="mt-1 text-xs text-navy-800/60">
                  Tiket VIP • Meja 07
                </p>
                <button
                  onClick={() => setDone(false)}
                  className="btn-shine mt-5 w-full rounded-xl border border-navy-900/20 py-3 font-semibold text-navy-900 hover:bg-sky-50"
                >
                  Scan tamu berikutnya
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs text-sky-100/80">
          <div className="rounded-lg bg-white/5 py-2">
            <b className="block text-base text-white">
              <AnimatedNumber value={248} startFromZero duration={1400} />
            </b>
            Terdaftar
          </div>
          <div className="rounded-lg bg-white/5 py-2">
            <b className="block text-base text-white">
              <AnimatedNumber
                value={done ? 187 : 186}
                startFromZero
                duration={1400}
              />
            </b>
            Hadir
          </div>
          <div className="rounded-lg bg-white/5 py-2">
            <b className="block text-base text-gold-300">
              <AnimatedNumber value={75} startFromZero duration={1400} />%
            </b>
            Kehadiran
          </div>
        </div>
      </div>
    </div>
  );
}
